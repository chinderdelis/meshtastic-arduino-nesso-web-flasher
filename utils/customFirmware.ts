import type { DeviceHardware, FirmwareResource } from '~/types/api'

/**
 * This deployment ships a single community-supported board: the Arduino
 * Nesso N1. Both its device entry and its firmware release are defined here so
 * the flasher does not depend on the upstream device/firmware APIs, which do
 * not (and per Meshtastic policy cannot) list this hardware.
 */
export const NESSO_TARGET = 'arduino-nesso-n1'
export const NESSO_FIRMWARE_VERSION = '2.8.1-nesso.2'
export const NESSO_FIRMWARE_ID = `v${NESSO_FIRMWARE_VERSION}`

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

export const NESSO_FIRMWARE: FirmwareResource = {
  id: NESSO_FIRMWARE_ID,
  title: 'Arduino Nesso N1 — Meshtastic 2.8.1 beta (community)',
}

/** Same-origin directory populated from public/firmware/<version>/. */
export const NESSO_FIRMWARE_BASE = `/firmware/${NESSO_FIRMWARE_VERSION}`
