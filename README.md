[![Live flasher](https://img.shields.io/badge/Live%20flasher-open%20now-2ea44f?style=for-the-badge)](https://nesso-n1-flasher.pages.dev)

# Meshtastic Web Flasher — Arduino Nesso N1 fork

## Live flasher

### [Open the Nesso N1 web flasher](https://nesso-n1-flasher.pages.dev)

**https://nesso-n1-flasher.pages.dev**

> **This fork is a Nesso-only deployment for the Arduino Nesso N1 (ESP32-C6).**
> It keeps the upstream Meshtastic Web Flasher code (© Meshtastic) but replaces
> the device and firmware lists with the community `arduino-nesso-n1` build.
> The Nesso is **not** an officially supported Meshtastic device, and this
> deployment is not affiliated with, sponsored by, or endorsed by Meshtastic or
> Arduino. Firmware, source and support:
> [chinderdelis/meshtastic-arduino-nesso-n1](https://github.com/chinderdelis/meshtastic-arduino-nesso-n1).
> Upstream project:
> [meshtastic/web-flasher](https://github.com/meshtastic/web-flasher).

## Introduction
Welcome to the Meshtastic Web Flasher - a user-friendly, robust tool designed for flashing Meshtastic devices. Leveraging the power of Nuxt/Vue and Tailwind CSS, this web application offers an easy-to-use interface for device flashing.

## Key Features
- **Espressif's esptool.js Integration**: Incorporates the official JavaScript port of Espressif's esptool for enhanced robustness and compatibility with newer Espressif silicon.
- **All-in-One Platform Support**: Designed to be a comprehensive solution, supporting a wide range of devices including nRF52 and Pico UF2.
- **Developer-Friendly Design**: Built with Nuxt/Vue, simplifying the development and maintenance process.
- **Built-in Serial Monitor**: The built-in Serial Monitor allows debugging and troubleshooting of issues encountered on Meshtastic devices via the native serial logging interface.

## Getting Started
For the Arduino Nesso N1, use the live flasher:

**[https://nesso-n1-flasher.pages.dev](https://nesso-n1-flasher.pages.dev)**

The upstream Meshtastic flasher at [flasher.meshtastic.org](https://flasher.meshtastic.org) does not include this community Nesso build.

## Contributing
Interested in contributing? Here's how you can get involved:

1. Clone this repository.
2. Make sure to install the dependencies:
```bash
pnpm install
```
3. Start the development server on `http://localhost:3000`:
```bash
pnpm run dev
```

Check out the full Nuxt [deployment documentation](https://nuxt.com/docs/getting-started/deployment#presets) for more information.

## Firmware assets in this fork

The flasher offers two Nesso builds, `2.8.4-nesso.1` (listed first) and
`2.8.3-nesso.1`. Each is served from `public/firmware/<version>/` so the flasher
and the binaries share the same origin, with these files:

- `firmware-<version>.json` — release manifest (targets).
- `firmware-arduino-nesso-n1-<version>.mt.json` — target manifest (files,
  MD5, partition table).
- `firmware-arduino-nesso-n1-<version>.bin` — application (`app0`).
- `firmware-arduino-nesso-n1-<version>.factory.bin` — merged factory image
  for clean install (`0x0`).
- `littlefs-arduino-nesso-n1-<version>.bin` — LittleFS (`spiffs`).

> The Nesso manifest intentionally has no `app1`/`flashApp` payload: the
> official release leaves that 640 KB slot empty. Do not add the application
> binary there; it does not fit.

To add a build, create its directory and add it to `NESSO_RELEASES` in
`utils/customFirmware.ts`, then run `pnpm test:run`,
rebuild with `pnpm generate`, and deploy:
```bash
wrangler pages deploy .output/public --project-name nesso-n1-flasher
```

## Feedback and Support
For bug reports, feature requests, or general queries, please open an issue in this repository. Your feedback helps us improve and evolve the Meshtastic Web Flasher.

Thank you for using and supporting the Meshtastic Web Flasher.

## Stats

![Alt](https://repobeats.axiom.co/api/embed/b5590d57a9c3443c86121c36ded22aeb28f709d2.svg "Repobeats analytics image")

## Credits

Nesso N1 version by [Antonino Albanese (chinderdelis)](https://github.com/chinderdelis), based on the [Meshtastic web flasher](https://github.com/meshtastic/web-flasher).

## Nota in italiano

### Flasher online: [nesso-n1-flasher.pages.dev](https://nesso-n1-flasher.pages.dev)

**Apri il flasher: <https://nesso-n1-flasher.pages.dev>**

Questo fork pubblica il flasher web dedicato all'Arduino Nesso N1 (ESP32-C6),
basato sul progetto originale [meshtastic/web-flasher](https://github.com/meshtastic/web-flasher)
di Meshtastic. Non è un dispositivo Meshtastic ufficiale: firmware e supporto
sono forniti dalla community in
[chinderdelis/meshtastic-arduino-nesso-n1](https://github.com/chinderdelis/meshtastic-arduino-nesso-n1).
Per il deploy su Cloudflare Pages: comando di build `pnpm generate`, directory
di output `.output/public`, variabile `NODE_VERSION=24`.
