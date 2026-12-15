export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3700" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-370-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sewerageopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3700" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sewerage Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for municipal sewerage and wastewater-collection-system operations coordination, covering intake, advisory, governance, scheduling, and safety-concern tracking without direct equi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sewerage-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SewerageIntakeRecord": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "GovernanceDecision": "entityId",
  "AdvisoryRecommendation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sewerage-intake": {
    "objectType": "SewerageIntakeRecord",
    "primaryKey": "entityId"
  },
  "schedule-maintenance-task": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "generate-advisory-recommendation": {
    "objectType": "AdvisoryRecommendation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
