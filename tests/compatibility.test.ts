import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import {
  assertMediaServiceM8Compatibility,
  getMediaServiceM8Compatibility,
  isMediaServiceM8ServiceVersionCompatible,
  MEDIA_SERVICE_M8_CONTRACT,
  MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
  MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION
} from "../src/runtime/compatibility.js";

const packageJson = JSON.parse(
  readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "../package.json"), "utf-8")
) as { mediaServiceM8?: { contract?: string; testedServiceVersion?: string; serviceVersionRange?: string } };

describe("media-service-m8 compatibility", () => {
  // The `mediaServiceM8` block is the published, machine-readable half of the
  // same claim `compatibility.ts` enforces at runtime: a host or a fleet tool
  // reads the package metadata, the browser preflight reads the constants.
  // Nothing else keeps the two halves together, so a contract repoint that
  // edited one and forgot the other would ship a package that advertises a
  // range it does not check. Pinned against the constants rather than against
  // literals so the next repoint has exactly one place to edit.
  it("keeps the published mediaServiceM8 package metadata identical to the constants", () => {
    expect(packageJson.mediaServiceM8).toEqual({
      contract: MEDIA_SERVICE_M8_CONTRACT,
      testedServiceVersion: MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION,
      serviceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE
    });
  });

  it("returns unknown without metadata", () => {
    const result = getMediaServiceM8Compatibility();
    expect(result.status).toBe("unknown");
    expect(result.expectedContract).toBe(MEDIA_SERVICE_M8_CONTRACT);
    expect(MEDIA_SERVICE_M8_CONTRACT).toBe("media-service-m8@1.1");
  });

  it("treats matching contract version or full id as compatible", () => {
    expect(getMediaServiceM8Compatibility({ contract_version: "1.1" }).status).toBe("compatible");
    expect(getMediaServiceM8Compatibility({ media_service_m8_contract: MEDIA_SERVICE_M8_CONTRACT }).status).toBe(
      "compatible"
    );
  });

  it("admits the additive 1.0 contract", () => {
    expect(getMediaServiceM8Compatibility({ contract_version: "1.0" }).status).toBe("compatible");
    expect(
      getMediaServiceM8Compatibility({ media_service_m8_contract: "media-service-m8@1.0" }).status
    ).toBe("compatible");
    expect(
      getMediaServiceM8Compatibility({ contract: { name: "media-service-m8", version: "1.0" } }).status
    ).toBe("compatible");
  });

  it("flags a mismatched contract version", () => {
    const result = getMediaServiceM8Compatibility({ media_contract_version: "2.0" });
    expect(result.status).toBe("incompatible");
    expect(result.reason).toContain("2.0");
    expect(getMediaServiceM8Compatibility({ contract_version: "0.0" }).status).toBe("incompatible");
  });

  it("checks the service version range", () => {
    expect(isMediaServiceM8ServiceVersionCompatible("2.0.0")).toBe(true);
    expect(isMediaServiceM8ServiceVersionCompatible("2.5.0")).toBe(true);
    expect(isMediaServiceM8ServiceVersionCompatible("2.0.1")).toBe(true);
    // The pre-role-tier 1.x line is out of range on purpose, not by oversight.
    expect(isMediaServiceM8ServiceVersionCompatible("1.9.9")).toBe(false);
    expect(isMediaServiceM8ServiceVersionCompatible("1.0.0")).toBe(false);
    // 3.x (the MINIO_* shim removal / S3_* rename, no contract change) is
    // admitted; the exclusive maximum moved to 4.0.0 for it.
    expect(isMediaServiceM8ServiceVersionCompatible("3.0.0")).toBe(true);
    // 4.x (packaged migrations, SSRF guard; the 1.1 contract unchanged) is
    // admitted too; the exclusive maximum moved to 5.0.0 for it.
    expect(isMediaServiceM8ServiceVersionCompatible("4.0.0")).toBe(true);
    expect(isMediaServiceM8ServiceVersionCompatible("4.9.9")).toBe(true);
    expect(isMediaServiceM8ServiceVersionCompatible("5.0.0")).toBe(false);
    expect(isMediaServiceM8ServiceVersionCompatible("nope")).toBe(false);
    expect(getMediaServiceM8Compatibility({ service_version: "2.0.0" }).status).toBe("compatible");
    expect(getMediaServiceM8Compatibility({ version: "0.9.0" }).status).toBe("incompatible");
  });

  it("reads the GET /meta payload shape (nested contract + version)", () => {
    const meta = {
      service: "M8MediaService",
      version: "2.0.0",
      api_version: "v1",
      contract: { name: "media-service-m8", version: "1.1", range: ">=1.0.0 <2.0.0" }
    };
    const result = getMediaServiceM8Compatibility(meta);
    expect(result.status).toBe("compatible");
    expect(result.contractVersion).toBe("1.1");
    expect(result.serviceVersion).toBe("2.0.0");
    expect(getMediaServiceM8Compatibility({ version: "2.0.0", contract: { version: "2.0" } }).status).toBe(
      "incompatible"
    );
  });

  it("admits the live media-service-m8 GET /meta payload verbatim", () => {
    // Verbatim auth-sdk-m8 ServiceMeta as media-service-m8 serves it at
    // {API_PREFIX}/meta: PROJECT_NAME, __version__ and the CONTRACT_* settings
    // measured at the service's HEAD. Hand-written flat fixtures are how the
    // service-version and payload-shape axes drift unnoticed across the fleet.
    const meta = {
      service: "M8MediaService",
      version: "2.0.0",
      api_version: "v1",
      contract: { name: "media-service-m8", version: "1.1", range: ">=1.0.0 <2.0.0" }
    };
    expect(getMediaServiceM8Compatibility(meta)).toMatchObject({
      status: "compatible",
      contractVersion: "1.1",
      serviceVersion: "2.0.0"
    });
    expect(() => assertMediaServiceM8Compatibility(meta)).not.toThrow();

    // The tested 4.0.0 service on the same payload shape is admitted.
    expect(getMediaServiceM8Compatibility({ ...meta, version: "4.0.0" })).toMatchObject({
      status: "compatible",
      serviceVersion: "4.0.0"
    });

    // Adjacent out-of-range service version on the same payload shape.
    expect(getMediaServiceM8Compatibility({ ...meta, version: "5.0.0" })).toMatchObject({
      status: "incompatible",
      serviceVersion: "5.0.0"
    });
  });

  it("rejects another service's /meta even when its contract version matches", () => {
    // Every M8 service serves this payload shape from the shared auth-sdk-m8
    // `mount_service_meta` helper, so a host pointed at the wrong sibling must be
    // named as a wrong contract, not blessed because the version digits happen to
    // line up. A sibling on "1.1" is the case the version comparison alone
    // cannot catch.
    const wrongService = {
      service: "M8FastApi",
      version: "1.0.0",
      api_version: "v1",
      contract: { name: "reparto-docente-m8", version: "1.1", range: ">=1.0.0 <2.0.0" }
    };
    const result = getMediaServiceM8Compatibility(wrongService);

    expect(result.status).toBe("incompatible");
    expect(result.reason).toContain("reparto-docente-m8");
    expect(result.reason).toContain(MEDIA_SERVICE_M8_CONTRACT);
    expect(() => assertMediaServiceM8Compatibility(wrongService)).toThrow("reparto-docente-m8");
  });

  it("accepts a nested contract that names the expected issuer", () => {
    expect(
      getMediaServiceM8Compatibility({ contract: { name: "media-service-m8", version: "1.1" } })
    ).toMatchObject({ status: "compatible", contractVersion: "1.1" });
  });

  it("ignores blank metadata strings", () => {
    expect(getMediaServiceM8Compatibility({ contract: "   ", version: "   " }).status).toBe("unknown");
  });

  it("prefers media-specific keys for both fields", () => {
    const result = getMediaServiceM8Compatibility({
      media_service_m8_version: "2.0.0",
      media_contract: "1.1"
    });
    expect(result.serviceVersion).toBe("2.0.0");
    expect(result.contractVersion).toBe("1.1");
  });

  it("asserts compatibility and throws on incompatible/unknown", () => {
    expect(assertMediaServiceM8Compatibility({ contract_version: "1.1" }).status).toBe("compatible");
    expect(() => assertMediaServiceM8Compatibility({ contract_version: "2.0" })).toThrow();
    expect(() => assertMediaServiceM8Compatibility({ contract_version: "0.0" })).toThrow();
    expect(() => assertMediaServiceM8Compatibility({})).toThrow();
    expect(assertMediaServiceM8Compatibility({}, false).status).toBe("unknown");
  });
});
