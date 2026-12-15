export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4722" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-472-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.beverageretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4722" as const;
export const ONTOLOGY_DISPLAY_NAME = "Beverage Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for specialized beverage retail stores (ISIC 4722) covering store verification, proposal-governance lifecycle, supply coordination, and compliance oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/beverage-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BeverageStore": "entityId",
  "GovernanceProposal": "entityId",
  "SupplyOrder": "entityId",
  "ComplianceConcern": "entityId",
  "StaffingOperation": "entityId",
  "SalesRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-store-credentials": {
    "objectType": "BeverageStore",
    "primaryKey": "entityId"
  },
  "submit-governance-proposal": {
    "objectType": "GovernanceProposal",
    "primaryKey": "entityId"
  },
  "flag-compliance-issue": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "schedule-staffing-shift": {
    "objectType": "StaffingOperation",
    "primaryKey": "entityId"
  },
  "log-sales-transaction": {
    "objectType": "SalesRecord",
    "primaryKey": "entityId"
  },
  "resolve-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
