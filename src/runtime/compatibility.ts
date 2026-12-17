export const MEDIA_SERVICE_M8_CONTRACT_ID = "media-service-m8";
export const MEDIA_SERVICE_M8_CONTRACT_VERSION = "1.1";
export const MEDIA_SERVICE_M8_CONTRACT = `${MEDIA_SERVICE_M8_CONTRACT_ID}@${MEDIA_SERVICE_M8_CONTRACT_VERSION}` as const;
const MEDIA_SERVICE_M8_COMPATIBLE_CONTRACTS = new Set([
  "1.0",
  `${MEDIA_SERVICE_M8_CONTRACT_ID}@1.0`,
  MEDIA_SERVICE_M8_CONTRACT_VERSION,
  MEDIA_SERVICE_M8_CONTRACT
]);
// The service version range moves with media-service-m8's package version, which
// reached 2.0.0 for the reader/writer role tiers and the anonymous PUBLIC read
// surface. The contract moves to 1.1 for the additive UX API surface; the
// service-version gate widens to admit 3.x alongside 2.x because
// media-service-m8 3.0.0 is an object-storage backend and env-var rename
// (MinIO-specific `MINIO_*` shim removed in favor of provider-neutral `S3_*`)
// with no change to the `1.1` HTTP contract this plugin models — so the range
// move is additive (a minor here), not a major. A pre-tier 1.x service is
// still refused: it cannot serve the authorization behavior this plugin's
// guards assume.
// media-service-m8 4.0.0 is a major for its operators only (packaged
// migrations, MySQL refused, `name:port` webhook hosts, debugpy refused in
// production) and keeps the 1.1 HTTP contract, so the gate widens again to
// admit 4.x — additive, a minor here, as the 3.x widening was.
// The service version this client was actually exercised against: 4.0.0, on
// the media-sdk-m8 1.0.0 / media-service-m8 3.0.0 shim-removal cut whose tree
// every schema here was diffed against. 3.0.1 fixed the hard purge; 3.0.2 is
// the Debian patch layer, the UTC session clock and typing fixes (the upload
// reject reason hoisted into a named alias with the same five values); 3.0.3
// and 3.0.4 move only dependencies (fastapi-m8 4.6.1 then 4.6.2, auth-sdk-m8
// 3.2.2 then 3.2.3) under the same 1.1 contract; 3.0.5 moves to fastapi-m8
// 4.7.0 / auth-sdk-m8 3.3.0 and fa-auth-m8 2.3.0 in its stacks, and 3.0.6
// moves its stacks to fa-auth-m8 2.4.0; 4.0.0 changes no route, request or
// response — each again with no served change.
// Nothing served changes, so this value tracks the fleet's compose pins and
// gates nothing.
//
// The gate is MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE below, which admits the
// whole 2.x line plus 3.x and 4.x, so a host pointed at the published 2.1.0
// passes preflight unchanged and this value never refuses it.
export const MEDIA_SERVICE_M8_TESTED_SERVICE_VERSION = "4.0.0";
export const MEDIA_SERVICE_M8_MIN_SERVICE_VERSION = "2.0.0";
export const MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE = "5.0.0";
export const MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE = `>=${MEDIA_SERVICE_M8_MIN_SERVICE_VERSION} <${MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE}`;

export type MediaServiceM8CompatibilityStatus = "compatible" | "incompatible" | "unknown";

export type MediaServiceM8VersionMetadata = {
  // ``contract`` accepts a flat string (legacy) or the GET /meta nested object
  // ``{ name, version, range }`` — the shape auth-sdk-m8 ServiceMeta returns.
  contract?: unknown;
  contract_version?: unknown;
  media_contract?: unknown;
  media_contract_version?: unknown;
  media_service_m8_contract?: unknown;
  version?: unknown;
  service_version?: unknown;
  media_service_m8_version?: unknown;
  // Extra GET /meta keys, accepted so the raw payload is assignable as-is.
  service?: unknown;
  api_version?: unknown;
};

export type MediaServiceM8Compatibility = {
  status: MediaServiceM8CompatibilityStatus;
  expectedContract: typeof MEDIA_SERVICE_M8_CONTRACT;
  expectedServiceVersionRange: typeof MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE;
  contractVersion?: string;
  serviceVersion?: string;
  reason?: string;
};

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

// Read ``contract.version`` from the GET /meta nested contract object.
function contractObjectVersion(value: unknown): string | undefined {
  if (typeof value === "object" && value !== null) {
    return stringValue((value as { version?: unknown }).version);
  }
  return undefined;
}

// Read ``contract.name`` from the GET /meta nested contract object.
//
// The flat-string contract forms carry the issuer id inline (``media-service-m8@1.0``)
// and are checked against it, but the nested object splits id and version apart.
// Without reading ``name`` the version check alone would bless any service whose
// contract happens to sit at the same version - and ``mount_service_meta`` is a
// shared auth-sdk-m8 helper, so every M8 service serves this same payload shape
// at ``{API_PREFIX}/meta``. A host pointed at the wrong sibling is exactly the
// misconfiguration the preflight exists to name.
function contractObjectName(value: unknown): string | undefined {
  if (typeof value === "object" && value !== null) {
    return stringValue((value as { name?: unknown }).name);
  }
  return undefined;
}

function parseSemver(version: string): [number, number, number] | undefined {
  const [withoutBuild = ""] = version.split("+", 1);
  const [core = ""] = withoutBuild.split("-", 1);
  const parts = core.split(".");
  if (
    parts.length !== 3 ||
    parts.some((part) => part.length === 0 || [...part].some((character) => character < "0" || character > "9"))
  ) {
    return undefined;
  }
  const [major, minor, patch] = parts.map(Number);
  return [major, minor, patch];
}

function compareSemver(left: string, right: string): number | undefined {
  const parsedLeft = parseSemver(left);
  const parsedRight = parseSemver(right);
  if (!parsedLeft || !parsedRight) return undefined;
  const [leftMajor, leftMinor, leftPatch] = parsedLeft;
  const [rightMajor, rightMinor, rightPatch] = parsedRight;
  return leftMajor - rightMajor || leftMinor - rightMinor || leftPatch - rightPatch;
}

export function isMediaServiceM8ServiceVersionCompatible(version: string): boolean {
  const aboveMin = compareSemver(version, MEDIA_SERVICE_M8_MIN_SERVICE_VERSION);
  const belowMax = compareSemver(version, MEDIA_SERVICE_M8_MAX_SERVICE_VERSION_EXCLUSIVE);
  return aboveMin !== undefined && belowMax !== undefined && aboveMin >= 0 && belowMax < 0;
}

export function getMediaServiceM8Compatibility(
  metadata: MediaServiceM8VersionMetadata = {}
): MediaServiceM8Compatibility {
  const contractVersion =
    stringValue(metadata.media_contract_version) ??
    stringValue(metadata.contract_version) ??
    stringValue(metadata.media_service_m8_contract) ??
    stringValue(metadata.media_contract) ??
    contractObjectVersion(metadata.contract) ??
    stringValue(metadata.contract);
  const serviceVersion =
    stringValue(metadata.media_service_m8_version) ??
    stringValue(metadata.service_version) ??
    stringValue(metadata.version);

  // Checked before the version, so a wrong service is reported as a wrong
  // service rather than as a version mismatch. Only applies when the payload
  // names an id at all - a nested contract without a `name` still falls through
  // to the version comparison below.
  const contractName = contractObjectName(metadata.contract);
  if (contractName && contractName !== MEDIA_SERVICE_M8_CONTRACT_ID) {
    return {
      status: "incompatible",
      expectedContract: MEDIA_SERVICE_M8_CONTRACT,
      expectedServiceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
      contractVersion,
      serviceVersion,
      reason: `Expected ${MEDIA_SERVICE_M8_CONTRACT}, received the ${contractName} contract - check the configured media API base`
    };
  }

  if (contractVersion && !MEDIA_SERVICE_M8_COMPATIBLE_CONTRACTS.has(contractVersion)) {
    return {
      status: "incompatible",
      expectedContract: MEDIA_SERVICE_M8_CONTRACT,
      expectedServiceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
      contractVersion,
      serviceVersion,
      reason: `Expected ${MEDIA_SERVICE_M8_CONTRACT}, received ${contractVersion}`
    };
  }

  if (serviceVersion && !isMediaServiceM8ServiceVersionCompatible(serviceVersion)) {
    return {
      status: "incompatible",
      expectedContract: MEDIA_SERVICE_M8_CONTRACT,
      expectedServiceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
      contractVersion,
      serviceVersion,
      reason: `Expected media-service-m8 service version ${MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE}, received ${serviceVersion}`
    };
  }

  if (contractVersion || serviceVersion) {
    return {
      status: "compatible",
      expectedContract: MEDIA_SERVICE_M8_CONTRACT,
      expectedServiceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
      contractVersion,
      serviceVersion
    };
  }

  return {
    status: "unknown",
    expectedContract: MEDIA_SERVICE_M8_CONTRACT,
    expectedServiceVersionRange: MEDIA_SERVICE_M8_SERVICE_VERSION_RANGE,
    reason: "No media-service-m8 contract or service version metadata was provided"
  };
}

export function assertMediaServiceM8Compatibility(
  metadata: MediaServiceM8VersionMetadata,
  requireKnown = true
): MediaServiceM8Compatibility {
  const compatibility = getMediaServiceM8Compatibility(metadata);
  if (compatibility.status === "incompatible" || (requireKnown && compatibility.status === "unknown")) {
    throw new Error(compatibility.reason);
  }
  return compatibility;
}
