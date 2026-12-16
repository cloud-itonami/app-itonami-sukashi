import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSellerAccount = defineObject({
  apiName: "SellerAccount",
  displayName: "Seller Account",
  pluralDisplayName: "Seller Accounts",
  description: "A registered seller account declared in sellers.json by an ad exchange, representing an entity authorized to sell ad inventory on behalf of publishers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerName: str(),
    exchangeDomain: str(),
    isConfidential: bool(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizedSeller = defineObject({
  apiName: "AuthorizedSeller",
  displayName: "Authorized Seller Declaration",
  pluralDisplayName: "Authorized Seller Declarations",
  description: "A publisher's declaration in ads.txt or app-ads.txt authorizing a specific seller to sell its inventory, forming one side of the two-sided handshake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publisherDomain: str(),
    authorizedSellerId: str(),
    authorizationType: str(),
    isTrusted: bool(),
    declarationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryNode = defineObject({
  apiName: "DeliveryNode",
  displayName: "Delivery Infrastructure Node",
  pluralDisplayName: "Delivery Infrastructure Nodes",
  description: "A network delivery node (IP, DNS, WHOIS, or ASN) observed in the ad-tech supply chain, used to trace ad serving paths and detect infrastructure anomalies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    addressValue: str(),
    geoRegion: str(),
    firstSeenTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFraudSignal = defineObject({
  apiName: "FraudSignal",
  displayName: "Fraud Signal",
  pluralDisplayName: "Fraud Signals",
  description: "A detected anomaly or fraud indicator in the ad-tech supply chain, such as a seller claimed by two domains, missing sellers.json confirmation, or spoofed inventory patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    severityScore: dbl(),
    isResolved: bool(),
    detectionTimestamp: ts(),
    resolutionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdCreative = defineObject({
  apiName: "AdCreative",
  displayName: "Ad Creative",
  pluralDisplayName: "Ad Creatives",
  description: "A registered ad creative artifact tracked through the supply chain, used to map creative-to-seller-to-publisher relationships and detect creative-level fraud.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creativeFormat: str(),
    creativeUrl: str(),
    isApproved: bool(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthEdge = defineObject({
  apiName: "AuthEdge",
  displayName: "Authentication Edge",
  pluralDisplayName: "Authentication Edges",
  description: "An edge in the authentication graph connecting a publisher domain to an exchange domain, representing the trust boundary between supply and demand sides.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDomain: str(),
    targetDomain: str(),
    edgeStrength: dbl(),
    isVerified: bool(),
    ingestionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSellerAccountAuthorizes = defineLink({
  apiName: "sellerAccountAuthorizes",
  one: {
    object: objSellerAccount,
    metadata: {
      apiName: "authorizedDeclarations",
      displayName: "authorizedDeclarations",
      pluralDisplayName: "authorizedDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizedSeller,
    metadata: {
      apiName: "authorizingSeller",
      displayName: "authorizingSeller",
      pluralDisplayName: "authorizingSeller",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizedSellerRoutesThrough = defineLink({
  apiName: "authorizedSellerRoutesThrough",
  one: {
    object: objAuthorizedSeller,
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
      apiName: "routingSeller",
      displayName: "routingSeller",
      pluralDisplayName: "routingSeller",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFraudSignalTargets = defineLink({
  apiName: "fraudSignalTargets",
  one: {
    object: objFraudSignal,
    metadata: {
      apiName: "targetedSellers",
      displayName: "targetedSellers",
      pluralDisplayName: "targetedSellers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerAccount,
    metadata: {
      apiName: "originatingSignal",
      displayName: "originatingSignal",
      pluralDisplayName: "originatingSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdCreativeServedBy = defineLink({
  apiName: "adCreativeServedBy",
  one: {
    object: objAdCreative,
    metadata: {
      apiName: "servingNodes",
      displayName: "servingNodes",
      pluralDisplayName: "servingNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryNode,
    metadata: {
      apiName: "servedCreative",
      displayName: "servedCreative",
      pluralDisplayName: "servedCreative",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthEdgeConnects = defineLink({
  apiName: "authEdgeConnects",
  one: {
    object: objAuthEdge,
    metadata: {
      apiName: "connectedDeclarations",
      displayName: "connectedDeclarations",
      pluralDisplayName: "connectedDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizedSeller,
    metadata: {
      apiName: "originatingEdge",
      displayName: "originatingEdge",
      pluralDisplayName: "originatingEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sukashiAdSupplyChainToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sukashiAdSupplyChainGovernedRecords",
      displayName: "sukashiAdSupplyChainGovernedRecords",
      pluralDisplayName: "sukashiAdSupplyChainGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerAccount,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sukashiAdSupplyChainToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sukashiAdSupplyChainDomainItems",
      displayName: "sukashiAdSupplyChainDomainItems",
      pluralDisplayName: "sukashiAdSupplyChainDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerAccount,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSellerAccount = defineCreateObjectAction({
  objectType: objSellerAccount,
  apiName: "register-seller-account",
  displayName: "Register Seller Account",
  description: "Ingest a new seller account from a sellers.json file, validating the exchange domain and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerName: reqStr(),
    exchangeDomain: reqStr(),
    isConfidential: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestAuthEdge = defineCreateObjectAction({
  objectType: objAuthEdge,
  apiName: "ingest-auth-edge",
  displayName: "Ingest Authentication Edge",
  description: "Record a new authentication edge between a publisher domain and an exchange domain, computing edge strength from handshake completeness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDomain: reqStr(),
    targetDomain: reqStr(),
    edgeStrength: reqDbl(),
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
  description: "Create a new fraud signal when a supply-chain anomaly is detected, such as duplicate seller IDs or unconfirmed sellers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severityScore: reqDbl(),
    isResolved: reqBool(),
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
  description: "Mark a fraud signal as resolved after investigation, recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severityScore: reqDbl(),
    isResolved: reqBool(),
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
  description: "Register a new delivery infrastructure node (IP, DNS, WHOIS, or ASN) observed in the ad-tech supply chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    addressValue: reqStr(),
    geoRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAdCreative = defineCreateObjectAction({
  objectType: objAdCreative,
  apiName: "register-ad-creative",
  displayName: "Register Ad Creative",
  description: "Register a new ad creative artifact and initiate supply-chain validation against authorized sellers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creativeFormat: reqStr(),
    creativeUrl: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
