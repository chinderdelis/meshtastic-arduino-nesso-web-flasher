# AGENTS.md — meshtastic-arduino-nesso-web-flasher

Leggi `NOTE.md` prima di lavorare. Questo repo è un fork **Nesso-only** di
`meshtastic/web-flasher`: il flasher deve mostrare solo l'Arduino Nesso N1 e
servire il firmware dalla stessa origine del sito.

## Contesto rapido

- Sito live: <https://nesso-n1-flasher.pages.dev>
- Repo: <https://github.com/chinderdelis/meshtastic-arduino-nesso-web-flasher>
- Branch di lavoro: `main`
- Firmware offerti: `2.8.4-nesso.1` (Meshtastic `2.8.4.518d1da`) e
  `2.8.3-nesso.1` (`2.8.3.65961e2`), in `public/firmware/<versione>/`. La cartella
  `2.8.1-nesso.2` resta nel repo ma non e piu in elenco.
- Device: `hwModel: 255`, `hwModelSlug: ARDUINO_NESSO_N1`,
  `platformioTarget: arduino-nesso-n1`, architettura `esp32-c6`.

## Comandi

`pnpm` non è installato globalmente: usare Corepack.

```bash
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm install --frozen-lockfile
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm test:run
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm generate
```

La build statica finisce in `.output/public`. `dist` è un symlink a quella
cartella.

Deploy Cloudflare Pages (direct upload):

```bash
npx --yes wrangler@latest pages deploy .output/public \
  --project-name nesso-n1-flasher \
  --branch main \
  --commit-dirty=true
```

Se l'account Cloudflare non è già quello attivo, impostare
`CLOUDFLARE_ACCOUNT_ID` o eseguire `npx wrangler whoami`. Non inserire
l'account ID nel repo.

## Invarianti sul firmware

- Il manifest di ogni versione del Nesso contiene solo:
  - `firmware-arduino-nesso-n1-<versione>.bin` → `app0`
  - `firmware-arduino-nesso-n1-<versione>.factory.bin` → clean install a `0x0`
  - `littlefs-arduino-nesso-n1-<versione>.bin` → `spiffs`
- **Non aggiungere un payload OTA in `app1`/`flashApp`.** Quella partizione è
  da 640 KB; l'app è da 2.7 MB. La release ufficiale la lascia vuota.
- Non cambiare `NESSO_RELEASES` in `utils/customFirmware.ts` senza aggiornare anche
  cartella, nomi file, manifest e MD5.
- Non sostituire gli asset con file non verificati: controllare byte e MD5.
- Non usare le API upstream per lista device o firmware: il fork deve restare
  indipendente e same-origin.

## Gotcha già incontrati

- Wrangler può creare un `pnpm-workspace.yaml` indesiderato che rompe
  `pnpm generate` con `ERROR packages field missing or empty`. Se ricompare,
  spostalo fuori dal repo prima di buildare.
- Il progetto Cloudflare `nesso-n1-flasher` esiste già. Non ricrearlo.
- Il primo `pages project create` ha richiesto `--force` perché Wrangler
  tentava la delega a Workers e cercava `pnpm` nel `PATH`. Non serve più.
- Il deploy è direct upload: `git push` **non** aggiorna il sito.
- Dopo il flash della beta 2.8.1, il telefono va dissociato/riassociato: un bond
  Bluetooth vecchio può causare un reboot di alcuni minuti dopo il salvataggio
  impostazioni. Non è un problema del flasher.

## Test e lint

- Gate principale: `corepack pnpm test:run` (attesi 345 test, 26 file) e
  `corepack pnpm generate`.
- `pnpm lint` completo ha molti errori preesistenti upstream: non usarlo come
  gate. Fare lint mirato sui file toccati.
- Prima di un commit: `git diff --check` e `git status`.

## Git

- Commit solo quando richiesto; messaggi in inglese all'imperativo.
- Push solo quando richiesto esplicitamente.
- `origin` è il fork; `upstream` è `meshtastic/web-flasher`. Non fare push su
  upstream.
- Non committare `.output`, `node_modules`, `.wrangler` o file di credenziali.

## Sicurezza

- Non eseguire flash, `esptool` o "Full Erase and Install" senza richiesta
  esplicita: il flash cancella le impostazioni del device.
- Non eseguire deploy in produzione senza richiesta esplicita.
- Non cancellare file o modificare partizioni senza consenso.
- Non leggere né stampare `.env`, `auth.json`, token o chiavi.
- Non modificare `~/.config/opencode/AGENTS.md` da questo progetto.
