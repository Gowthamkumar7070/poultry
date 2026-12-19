// Keep manual playback available even on a metered connection.
export function graphicsProfile() {
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string; downlink?: number };
  };
  const connection = device.connection;
  const metered = Boolean(connection?.saveData || /2g/.test(connection?.effectiveType ?? ''));
  const compact =
    metered ||
    connection?.effectiveType === '3g' ||
    (connection?.downlink ?? 10) < 2 ||
    (device.deviceMemory ?? 8) <= 2 ||
    (device.hardwareConcurrency ?? 8) <= 2;
  return { compact, metered };
}
