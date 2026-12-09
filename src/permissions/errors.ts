import type { NativePayloadIssue } from "../native/payload-issues";

export class BluetoothPermissionResponseError extends Error {
  constructor(readonly issues: readonly NativePayloadIssue[]) {
    super(
      issues
        .map((issue) => `${["$", ...issue.path].map(String).join(".")}: ${issue.message}`)
        .join("\n"),
    );
    this.name = "BluetoothPermissionResponseError";
  }
}
