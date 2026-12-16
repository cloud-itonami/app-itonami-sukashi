export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sukashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sukashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sukashiadsupplychain" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSukashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sukashi Ad-Tech Supply Chain Observatory" as const;
export const ONTOLOGY_SUMMARY = "A Kotoba-native observatory over the programmatic advertising supply chain, tracking authorized sellers, delivery infrastructure, fraud signals, and ad creatives to detect unauthorized inventory and s" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sukashiAdSupplyChainToRepositoryAnchor",
    "fromObject": "SellerAccount",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sukashiAdSupplyChainToCanonicalParent",
    "fromObject": "SellerAccount",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/sukashi-ad-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SellerAccount": "entityId",
  "AuthorizedSeller": "entityId",
  "DeliveryNode": "entityId",
  "FraudSignal": "entityId",
  "AdCreative": "entityId",
  "AuthEdge": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-seller-account": {
    "objectType": "SellerAccount",
    "primaryKey": "entityId"
  },
  "ingest-auth-edge": {
    "objectType": "AuthEdge",
    "primaryKey": "entityId"
  },
  "flag-fraud-signal": {
    "objectType": "FraudSignal",
    "primaryKey": "entityId"
  },
  "resolve-fraud-signal": {
    "objectType": "FraudSignal",
    "primaryKey": "entityId"
  },
  "register-delivery-node": {
    "objectType": "DeliveryNode",
    "primaryKey": "entityId"
  },
  "register-ad-creative": {
    "objectType": "AdCreative",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
