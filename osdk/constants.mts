export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sukashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sukashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sukashiadsupplychain" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSukashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sukashi Ad-Tech Supply-Chain Observatory" as const;
export const ONTOLOGY_SUMMARY = "A Kotoba-native observatory over the programmatic advertising supply chain that ingests ads.txt, sellers.json, and fraud signals to surface unauthorized inventory and spoofed delivery infrastructure." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sukashi-ad-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdCreative": "entityId",
  "SellerAccount": "entityId",
  "AuthorizedSeller": "entityId",
  "FraudSignal": "entityId",
  "DeliveryNode": "entityId",
  "AuthEdge": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  "publish-intel-report": {
    "objectType": "FraudSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
