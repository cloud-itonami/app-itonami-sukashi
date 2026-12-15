import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sukashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdCreative = defineObject({
  apiName: "AdCreative",
  displayName: "Ad Creative",
  pluralDisplayName: "Ad Creatives",
  description: "A creative asset bound to a campaign, representing the ad unit served to end users.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creativeName: str(),
    campaignId: str(),
    format: str(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerAccount = defineObject({
  apiName: "SellerAccount",
  displayName: "Seller Account",
  pluralDisplayName: "Seller Accounts",
  description: "A seller account declared in sellers.json by an exchange, used to validate authorized inventory paths.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    exchangeDomain: str(),
    isConfident: bool(),
    isDirect: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizedSeller = defineObject({
  apiName: "AuthorizedSeller",
  displayName: "Authorized Seller",
  pluralDisplayName: "Authorized Sellers",
  description: "A seller entry from ads.txt or app-ads.txt declaring which sellers may sell a publisher's inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerDomain: str(),
    sellerAccountId: str(),
    sellerType: str(),
    isAuthorized: bool(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFraudSignal = defineObject({
  apiName: "FraudSignal",
  displayName: "Fraud Signal",
  pluralDisplayName: "Fraud Signals",
  description: "A detected fraud or spoofing signal arising from supply-chain inconsistencies or delivery anomalies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    severity: int(),
    confidence: dbl(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryNode = defineObject({
  apiName: "DeliveryNode",
  displayName: "Delivery Node",
  pluralDisplayName: "Delivery Nodes",
  description: "A delivery infrastructure node (IP, DNS, WHOIS, ASN) observed in the ad-tech serving path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ipAddress: str(),
    asnNumber: int(),
    dnsRecord: str(),
    geoRegion: str(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthEdge = defineObject({
  apiName: "AuthEdge",
  displayName: "Auth Edge",
  pluralDisplayName: "Auth Edges",
  description: "An authentication edge binding a publisher domain to its declared sellers, forming the trust boundary of the supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publisherDomain: str(),
    authType: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServesCreative = defineLink({
  apiName: "servesCreative",
  one: {
    object: objDeliveryNode,
    metadata: {
      apiName: "servedCreatives",
      displayName: "servedCreatives",
      pluralDisplayName: "servedCreatives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdCreative,
    metadata: {
      apiName: "servingNode",
      displayName: "servingNode",
      pluralDisplayName: "servingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresSeller = defineLink({
  apiName: "declaresSeller",
  one: {
    object: objAuthEdge,
    metadata: {
      apiName: "authorizedSellers",
      displayName: "authorizedSellers",
      pluralDisplayName: "authorizedSellers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizedSeller,
    metadata: {
      apiName: "declaringEdge",
      displayName: "declaringEdge",
      pluralDisplayName: "declaringEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesSeller = defineLink({
  apiName: "validatesSeller",
  one: {
    object: objAuthorizedSeller,
    metadata: {
      apiName: "confirmedSellerAccounts",
      displayName: "confirmedSellerAccounts",
      pluralDisplayName: "confirmedSellerAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerAccount,
    metadata: {
      apiName: "validatingEntry",
      displayName: "validatingEntry",
      pluralDisplayName: "validatingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlagsFraudSignal = defineLink({
  apiName: "flagsFraudSignal",
  one: {
    object: objSellerAccount,
    metadata: {
      apiName: "fraudSignals",
      displayName: "fraudSignals",
      pluralDisplayName: "fraudSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFraudSignal,
    metadata: {
      apiName: "flaggedAccount",
      displayName: "flaggedAccount",
      pluralDisplayName: "flaggedAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesThroughNode = defineLink({
  apiName: "routesThroughNode",
  one: {
    object: objAdCreative,
    metadata: {
      apiName: "deliveryNodes",
      displayName: "deliveryNodes",
      pluralDisplayName: "deliveryNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryNode,
    metadata: {
      apiName: "routedCreative",
      displayName: "routedCreative",
      pluralDisplayName: "routedCreative",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestAuthEdge = defineCreateObjectAction({
  objectType: objAuthEdge,
  apiName: "ingest-auth-edge",
  displayName: "Ingest Auth Edge",
  description: "Register a new publisher domain auth edge from a crawled ads.txt or sellers.json file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publisherDomain: reqStr(),
    authType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFraudSignal = defineCreateObjectAction({
  objectType: objFraudSignal,
  apiName: "flag-fraud-signal",
  displayName: "Flag Fraud Signal",
  description: "Record a detected supply-chain inconsistency as a fraud signal with severity and confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severity: reqInt(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveFraudSignal = defineCreateObjectAction({
  objectType: objFraudSignal,
  apiName: "resolve-fraud-signal",
  displayName: "Resolve Fraud Signal",
  description: "Mark a fraud signal as resolved after investigation or automated re-verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severity: reqInt(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDeliveryNode = defineCreateObjectAction({
  objectType: objDeliveryNode,
  apiName: "register-delivery-node",
  displayName: "Register Delivery Node",
  description: "Register a new delivery infrastructure node observed during crawl or fraud bridge analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ipAddress: reqStr(),
    asnNumber: reqInt(),
    dnsRecord: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIntelReport = defineCreateObjectAction({
  objectType: objFraudSignal,
  apiName: "publish-intel-report",
  displayName: "Publish Intel Report",
  description: "Compile and publish an intelligence report summarizing active fraud signals and supply-chain gaps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severity: reqInt(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
