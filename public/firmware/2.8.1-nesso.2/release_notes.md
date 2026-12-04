# Arduino Nesso N1 — Meshtastic 2.8.1 beta (community)

Unofficial community build of Meshtastic for the Arduino Nesso N1 (ESP32-C6).
This is not affiliated with, sponsored by, or endorsed by Meshtastic or Arduino.

## What's included

- Base: Meshtastic firmware v2.8.1 (tag `v2.8.1.8e6a88d`)
- Target: `arduino-nesso-n1`, ESP32-C6, 8 MB flash, BLE enabled
- 2M PHY + Data Length Extension for more stable Bluetooth connections
- Clean BLE disconnect before reboot, so phones can re-pair reliably
- ST7789 display, FT5x06 touch, PI4IO buttons, BQ27220 battery gauge

## Before flashing

- Use Chrome or Edge on desktop: the Web Serial API is required.
- A full erase resets the device configuration. Back up any keys or settings
  you need before proceeding.
- If the serial port does not appear, hold **BOOT**, press and release
  **RESET**, then release **BOOT**, and retry.

## Known issues

- Beta quality: some peripherals are missing or only partially verified.
- No GPS.
- BLE is much more stable than the alpha build, but unusual phone/OS
  combinations may still expose edge cases.

Source and issue tracker:
https://github.com/chinderdelis/meshtastic-arduino-nesso-n1
