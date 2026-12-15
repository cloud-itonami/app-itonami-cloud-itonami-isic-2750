export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2750" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-275-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.domesticapplianceplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2750" as const;
export const ONTOLOGY_DISPLAY_NAME = "Domestic Appliance Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2750 domestic-appliance manufacturing plant operations coordination, covering production batches, safety testing, equipment maintenance, and shipment management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/domestic-appliance-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "SafetyTestRecord": "entityId",
  "EquipmentMaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "ShipmentOrder": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "record-safety-test-result": {
    "objectType": "SafetyTestRecord",
    "primaryKey": "entityId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
