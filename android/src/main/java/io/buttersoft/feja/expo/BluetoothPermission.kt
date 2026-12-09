package io.buttersoft.feja.expo

import android.Manifest
import android.os.Build
import expo.modules.kotlin.exception.CodedException

internal fun bluetoothPermissionName(kind: String): String {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) {
        throw CodedException("Bluetooth scan/connection runtime permissions require Android 12 or newer")
    }

    return when (kind) {
        "scan" -> Manifest.permission.BLUETOOTH_SCAN
        "connect" -> Manifest.permission.BLUETOOTH_CONNECT
        else -> throw CodedException("Unknown Bluetooth permission kind: $kind")
    }
}