import { Schema } from "effect";

export const BluetoothPermissionKindSchema = Schema.Literals(["scan", "connect"]);

export type BluetoothPermissionKind = typeof BluetoothPermissionKindSchema.Type;

export const BluetoothPermissionResponseSchema = Schema.Struct({
  status: Schema.Literals(["undetermined", "denied", "granted"]),
  granted: Schema.Boolean,
  canAskAgain: Schema.Boolean,
  expires: Schema.Union([Schema.Literal("never"), Schema.Finite]),
});

export type BluetoothPermissionResponse = typeof BluetoothPermissionResponseSchema.Type;

export const decodeBluetoothPermissionResponse = Schema.decodeUnknownResult(
  BluetoothPermissionResponseSchema,
);

export type BluetoothPermissionRequirement =
  | { readonly required: false }
  | {
      readonly required: true;
      readonly response: BluetoothPermissionResponse;
    };
