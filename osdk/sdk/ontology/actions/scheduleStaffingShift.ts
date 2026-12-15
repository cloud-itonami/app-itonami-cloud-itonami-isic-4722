import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStaffingShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationDate: {
      displayName: 'OperationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStaffCount: {
      displayName: 'PlannedStaffCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shiftDurationHours: {
      displayName: 'ShiftDurationHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    trainingCompleted: {
      displayName: 'TrainingCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a staffing operation record with planned staff count, shift duration, and training-compliance tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStaffCount: ActionParam.PrimitiveType<'integer'>;

    readonly shiftDurationHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly trainingCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a staffing operation record with planned staff count, shift duration, and training-compliance tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStaffingShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStaffingShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a staffing operation record with planned staff count, shift duration, and training-compliance tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} operationDate
 * @param {ActionParam.PrimitiveType<"integer">} plannedStaffCount
 * @param {ActionParam.PrimitiveType<"double">} [shiftDurationHours]
 * @param {ActionParam.PrimitiveType<"boolean">} trainingCompleted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStaffingShift extends ActionDefinition<scheduleStaffingShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStaffingShift';
    description: 'Creates a staffing operation record with planned staff count, shift duration, and training-compliance tracking.';
    displayName: 'Schedule Staffing Shift';
    modifiedEntities: {
      StaffingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStaffingShift.ParamsDefinition;
    rid: 'ri.action.schedule-staffing-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-staffing-shift';

    signatures: scheduleStaffingShift.Signatures;
  };
  apiName: 'scheduleStaffingShift';
  type: 'action';
  unsanitizedApiName: 'schedule-staffing-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStaffingShift: scheduleStaffingShift = {
  apiName: 'scheduleStaffingShift',
  type: 'action',
  unsanitizedApiName: 'schedule-staffing-shift',
  osdkMetadata: $osdkMetadata,
};
