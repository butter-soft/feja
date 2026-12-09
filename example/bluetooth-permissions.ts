import { getBluetoothPermissionAsync, requestBluetoothPermissionAsync } from "@bvtter/feja";

const kinds = ["scan", "connect"] as const;

export const queryBluetoothPermissions = async () => {
  const scan = await getBluetoothPermissionAsync("scan");
  const connect = await getBluetoothPermissionAsync("connect");

  const permissions = { scan, connect };
  console.log("Bluetooth permissions:", permissions);

  return permissions;
};

export const prepareBluetoothPermissions = async () => {
  for (const kind of kinds) {
    const current = await getBluetoothPermissionAsync(kind);
    console.log(`Bluetooth ${kind} before request:`, current);

    if (!current.required || current.response.granted) {
      continue;
    }

    if (!current.response.canAskAgain) {
      throw new Error(`Enable Bluetooth ${kind} permission in Settings.`);
    }

    const requested = await requestBluetoothPermissionAsync(kind);
    console.log(`Bluetooth ${kind} request result:`, requested);

    if (!requested.required || requested.response.granted) {
      continue;
    }

    if (!requested.response.canAskAgain) {
      throw new Error(`Enable Bluetooth ${kind} permission in Settings.`);
    }

    throw new Error(`Bluetooth ${kind} permission is required.`);
  }
};
