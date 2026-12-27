import type { DeviceHardware, FirmwareResource } from '~/types/api'

/**
 * This deployment ships a single community-supported board: the Arduino
 * Nesso N1. Both its device entry and its firmware release are defined here so
 * the flasher does not depend on the upstream device/firmware APIs, which do
 * not (and per Meshtastic policy cannot) list this hardware.
 */
export const NESSO_TARGET = 'arduino-nesso-n1'
/** Builds offered by the flasher, newest first. Each one has its own public/firmware/<version>/. */
export const NESSO_RELEASES = [
  { version: '2.8.4-nesso.1', meshtastic: '2.8.4' },
  { version: '2.8.3-nesso.1', meshtastic: '2.8.3' },
]

export const NESSO_DEVICE: DeviceHardware = {
  // PRIVATE_HW: community ports do not get an official HardwareModel id.
  hwModel: 255,
  hwModelSlug: 'ARDUINO_NESSO_N1',
  platformioTarget: NESSO_TARGET,
  architecture: 'esp32-c6',
  activelySupported: true,
  displayName: 'Arduino Nesso N1',
  supportLevel: 3,
  tags: ['Arduino'],
  images: ['nesso_n1.svg'],
  partitionScheme: '8MB',
  hasMui: false,
  hasInkHud: false,
  url: 'https://github.com/chinderdelis/meshtastic-arduino-nesso-n1',
}

export const NESSO_FIRMWARES: FirmwareResource[] = NESSO_RELEASES.map(({ version, meshtastic }) => ({
  id: `v${version}`,
  title: `Arduino Nesso N1 — Meshtastic ${meshtastic} (community)`,
}))

/** Same-origin directory of a Nesso build, or undefined for any other version. */
export function getNessoFirmwareBase(version: string): string | undefined {
  const clean = version.replace(/^v/, '')
  return NESSO_RELEASES.some(release => release.version === clean) ? `/firmware/${clean}` : undefined
}
