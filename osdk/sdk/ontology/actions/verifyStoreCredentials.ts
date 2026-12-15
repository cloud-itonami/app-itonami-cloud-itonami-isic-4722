import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStoreCredentials {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    businessRegistrationExists: {
      displayName: 'BusinessRegistrationExists';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    liquorRetailLicenseExists: {
      displayName: 'LiquorRetailLicenseExists';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storeName: {
      displayName: 'StoreName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storeVerified: {
      displayName: 'StoreVerified';
      multiplicity: false;
      nullable: true;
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
   * Validates that the store's business registration and liquor retail license both exist and are independently verified, setting the storeVerified flag.
   */
  export interface Params {
    readonly businessRegistrationExists: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly liquorRetailLicenseExists?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storeName: ActionParam.PrimitiveType<'string'>;

    readonly storeVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates that the store's business registration and liquor retail license both exist and are independently verified, setting the storeVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStoreCredentials.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStoreCredentials.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates that the store's business registration and liquor retail license both exist and are independently verified, setting the storeVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} businessRegistrationExists
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"boolean">} [liquorRetailLicenseExists]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} storeName
 * @param {ActionParam.PrimitiveType<"boolean">} [storeVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStoreCredentials extends ActionDefinition<verifyStoreCredentials.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStoreCredentials';
    description: "Validates that the store's business registration and liquor retail license both exist and are independently verified, setting the storeVerified flag.";
    displayName: 'Verify Store Credentials';
    modifiedEntities: {
      BeverageStore: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStoreCredentials.ParamsDefinition;
    rid: 'ri.action.verify-store-credentials';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-store-credentials';

    signatures: verifyStoreCredentials.Signatures;
  };
  apiName: 'verifyStoreCredentials';
  type: 'action';
  unsanitizedApiName: 'verify-store-credentials';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStoreCredentials: verifyStoreCredentials = {
  apiName: 'verifyStoreCredentials',
  type: 'action',
  unsanitizedApiName: 'verify-store-credentials',
  osdkMetadata: $osdkMetadata,
};
