# Arduino Nesso N1 — Meshtastic 2.8.4 (community)

Unofficial community build of Meshtastic for the Arduino Nesso N1 (ESP32-C6).
This is not affiliated with, sponsored by, or endorsed by Meshtastic or Arduino.

## What's included

- Base: Meshtastic firmware v2.8.4 (tag `v2.8.4.518d1da`)
- Target: `arduino-nesso-n1`, ESP32-C6, 8 MB partition table, BLE enabled
- Battery level and voltage from the BQ27220 fuel gauge
- 2M PHY + Data Length Extension and a clean BLE disconnect before reboot
- ST7789 display, FT5x06 touch, PI4IO buttons

## Before flashing

- Use Chrome or Edge on desktop: the Web Serial API is required.
- For the first flash choose "Full Erase and Install". A full erase resets the
  device configuration, so back up any keys or settings you need first.
- If the serial port does not appear, hold **BOOT**, press and release
  **RESET**, then release **BOOT**, and retry.

## Known issues

- Going back to 2.8.3 from 2.8.4 has not been tested: use "Full Erase and Install".
- A user reports frequent reboots after changing role; not reproduced so far.
- Not tested: battery behaviour without USB, the optional QMP6988 sensor.
- The board reports itself as `PRIVATE_HW` (no official hardware model yet).
- No GPS.

Source and issue tracker:
https://github.com/chinderdelis/meshtastic-arduino-nesso-n1
