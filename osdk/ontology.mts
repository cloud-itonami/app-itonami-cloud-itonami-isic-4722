import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBeverageStore = defineObject({
  apiName: "BeverageStore",
  displayName: "Beverage Store",
  pluralDisplayName: "Beverage Stores",
  description: "A specialized beverage retail store (liquor, wine, or craft-beer) under ISIC Rev.4 class 4722, tracked through its verification and licensing state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    isicCode: str(),
    businessRegistrationExists: bool(),
    liquorRetailLicenseExists: bool(),
    storeVerified: bool(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceProposal = defineObject({
  apiName: "GovernanceProposal",
  displayName: "Governance Proposal",
  pluralDisplayName: "Governance Proposals",
  description: "A proposal submitted by the store actor to the Governor, carrying an effect that must be :propose for acceptance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    effect: str(),
    submittedAt: ts(),
    payloadSummary: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order for beverages, tracking the full lifecycle from proposal through governance to fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    totalAmount: dbl(),
    quantity: int(),
    orderedAt: ts(),
    fulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceConcern = defineObject({
  apiName: "ComplianceConcern",
  displayName: "Compliance Concern",
  pluralDisplayName: "Compliance Concerns",
  description: "A flagged compliance issue related to responsible alcohol service, age verification, or licensing within the store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    flaggedAt: ts(),
    resolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffingOperation = defineObject({
  apiName: "StaffingOperation",
  displayName: "Staffing Operation",
  pluralDisplayName: "Staffing Operations",
  description: "A scheduled staffing operation for the store, covering shift planning and responsible-service training compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationDate: ts(),
    plannedStaffCount: int(),
    trainingCompleted: bool(),
    shiftDurationHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesRecord = defineObject({
  apiName: "SalesRecord",
  displayName: "Sales Record",
  pluralDisplayName: "Sales Records",
  description: "An individual sales transaction logged at the store, with age-verification status and product category tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    productCategory: str(),
    saleAmount: dbl(),
    ageVerified: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoreProposals = defineLink({
  apiName: "storeProposals",
  one: {
    object: objBeverageStore,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceProposal,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreSupplyOrders = defineLink({
  apiName: "storeSupplyOrders",
  one: {
    object: objBeverageStore,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreComplianceConcerns = defineLink({
  apiName: "storeComplianceConcerns",
  one: {
    object: objBeverageStore,
    metadata: {
      apiName: "complianceConcerns",
      displayName: "complianceConcerns",
      pluralDisplayName: "complianceConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceConcern,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreStaffingOperations = defineLink({
  apiName: "storeStaffingOperations",
  one: {
    object: objBeverageStore,
    metadata: {
      apiName: "staffingOperations",
      displayName: "staffingOperations",
      pluralDisplayName: "staffingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffingOperation,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalSalesRecords = defineLink({
  apiName: "proposalSalesRecords",
  one: {
    object: objGovernanceProposal,
    metadata: {
      apiName: "salesRecords",
      displayName: "salesRecords",
      pluralDisplayName: "salesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesRecord,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStoreCredentials = defineCreateObjectAction({
  objectType: objBeverageStore,
  apiName: "verify-store-credentials",
  displayName: "Verify Store Credentials",
  description: "Validates that the store's business registration and liquor retail license both exist and are independently verified, setting the storeVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    isicCode: reqStr(),
    businessRegistrationExists: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernanceProposal = defineCreateObjectAction({
  objectType: objGovernanceProposal,
  apiName: "submit-governance-proposal",
  displayName: "Submit Governance Proposal",
  description: "Creates a new proposal with effect set to 'propose' for routing through the Governor pipeline (advise → govern → decide → commit|hold|escalate).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceIssue = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "flag-compliance-issue",
  displayName: "Flag Compliance Issue",
  description: "Registers a new compliance concern with severity classification and initiates the resolution workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStaffingShift = defineCreateObjectAction({
  objectType: objStaffingOperation,
  apiName: "schedule-staffing-shift",
  displayName: "Schedule Staffing Shift",
  description: "Creates a staffing operation record with planned staff count, shift duration, and training-compliance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationDate: reqTs(),
    plannedStaffCount: reqInt(),
    trainingCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSalesTransaction = defineCreateObjectAction({
  objectType: objSalesRecord,
  apiName: "log-sales-transaction",
  displayName: "Log Sales Transaction",
  description: "Records a sales transaction with product category, amount, and age-verification status for audit-ledger purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    productCategory: reqStr(),
    saleAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "resolve-compliance-concern",
  displayName: "Resolve Compliance Concern",
  description: "Marks a compliance concern as resolved and records resolution notes for the audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
