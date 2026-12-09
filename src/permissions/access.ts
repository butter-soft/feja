import { Result, Schema } from "effect";
import { Platform } from "react-native";

import NativeModule from "../native/FejaModule";
import { makeNativePayloadIssues } from "../native/payload-issues";
import {
  BluetoothPermissionKindSchema,
  decodeBluetoothPermissionResponse,
  type BluetoothPermissionKind,
  type BluetoothPermissionRequirement,
} from "./bluetooth";
import { BluetoothPermissionResponseError } from "./errors";

const decodeKind = Schema.decodeUnknownSync(BluetoothPermissionKindSchema);

const runBluetoothPermission = async (
  kind: BluetoothPermissionKind,
  invoke: (kind: BluetoothPermissionKind) => Promise<unknown>,
): Promise<BluetoothPermissionRequirement> => {
  const validKind = decodeKind(kind);

  if (Platform.OS === "ios") {
    return { required: false };
  }

  if (Platform.OS !== "android") {
    throw new Error("Bluetooth permission APIs are only supported on iOS and Android");
  }

  if (Platform.Version < 31) {
    return { required: false };
  }

  const encoded = await invoke(validKind);

  const response = decodeBluetoothPermissionResponse(encoded).pipe(
    Result.mapError(makeNativePayloadIssues),
    Result.match({
      onSuccess: (value) => value,
      onFailure: (issues) => {
        throw new BluetoothPermissionResponseError(issues);
      },
    }),
  );

  return { required: true, response };
};

export const getBluetoothPermissionAsync = (kind: BluetoothPermissionKind) =>
  runBluetoothPermission(kind, (value) => NativeModule.getBluetoothPermissionAsync(value));

export const requestBluetoothPermissionAsync = (kind: BluetoothPermissionKind) =>
  runBluetoothPermission(kind, (value) => NativeModule.requestBluetoothPermissionAsync(value));
