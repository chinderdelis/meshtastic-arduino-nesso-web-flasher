# NOTE — Flasher web per Arduino Nesso N1

## Stato attuale

- Flasher online: <https://nesso-n1-flasher.pages.dev>
- Repo fork: <https://github.com/chinderdelis/meshtastic-arduino-nesso-web-flasher>
- Branch: `main`; cartella: `/home/anto/progetti/nesso/meshtastic/web-flasher`
- Il device è stato flashato con successo dall'utente; il flasher è considerato operativo.
- Il manifest è allineato alla release ufficiale del firmware: `app0` + factory + littlefs; la partizione `app1`/`flashApp` resta intenzionalmente vuota.
- Dopo il flash della beta 2.8.1 il telefono va dissociato/riassociato: un bond Bluetooth vecchio può causare un reboot di alcuni minuti dopo il salvataggio impostazioni. Dopo la riassociazione l'utente ha riportato reboot veloce.
- Il deploy Cloudflare è direct upload: un push su GitHub non aggiorna il sito.

## Obiettivo

Pubblicare un flasher web dedicato all'Arduino Nesso N1 (ESP32-C6), basato su un
fork di [meshtastic/web-flasher](https://github.com/meshtastic/web-flasher), con
firmware Meshtastic ospitato sullo stesso dominio del sito. Il Nesso non è un
dispositivo Meshtastic ufficiale: il supporto è comunitario e fa capo a
[chinderdelis/meshtastic-arduino-nesso-n1](https://github.com/chinderdelis/meshtastic-arduino-nesso-n1).

Il percorso di proposta upstream è stato abbandonato: Meshtastic riserva gli
`HardwareModel` ai partner e l'issue `meshtastic/firmware#8744` è stata chiusa
come "not planned". Il Nesso usa `PRIVATE_HW = 255`.

## Ramo e cartella di lavoro

- Radice del progetto: `/home/anto/progetti/nesso/meshtastic`
- Repo Git (unico): `/home/anto/progetti/nesso/meshtastic/web-flasher`
- Branch: `main`
- `origin`: `https://github.com/chinderdelis/meshtastic-arduino-nesso-web-flasher.git`
- `upstream`: `https://github.com/meshtastic/web-flasher.git`
- Il vecchio URL GitHub `chinderdelis/web-flasher` reindirizza al nuovo nome.
- La build statica è in `.output/public`; `dist` è un symlink a `.output/public`.

## Cosa è stato fatto

### Codice del flasher

- Creato `utils/customFirmware.ts` con:
  - `NESSO_TARGET = 'arduino-nesso-n1'`
  - `NESSO_FIRMWARE_VERSION = '2.8.1-nesso.2'`
  - `NESSO_FIRMWARE_ID = 'v2.8.1-nesso.2'`
  - `NESSO_FIRMWARE_BASE = '/firmware/2.8.1-nesso.2'`
  - `NESSO_DEVICE`: `hwModel: 255`, `hwModelSlug: 'ARDUINO_NESSO_N1'`,
    architettura `esp32-c6`, `activelySupported: true`, `supportLevel: 3`,
    `partitionScheme: '8MB'`, `hasMui: false`, `hasInkHud: false`.
- Modificato `utils/firmwareUrl.ts` per servire la versione custom da
  `NESSO_FIRMWARE_BASE` (same-origin, senza CORS).
- Modificato `stores/deviceStore.ts`: la lista device non chiama più l'API
  upstream, contiene solo `NESSO_DEVICE`.
- Modificato `stores/firmwareStore.ts`:
  - lista firmware stabile limitata a `NESSO_FIRMWARE`;
  - canali alpha/nightly svuotati;
  - nessuna chiamata alle API firmware upstream;
  - i payload `app1` mancanti sono loggati come warning, non come errore.
- Modificato `components/Firmware.vue` per nascondere le sezioni alpha/stable
  quando vuote.
- Aggiornate le label in `i18n/locales/en.json` e `i18n/locales/it.json`.
- Aggiunto `packageManager: "pnpm@9.15.9"` in `package.json`.
- Aggiunta immagine device `public/img/devices/nesso_n1.svg`.

### Firmware e manifest

Cartella: `public/firmware/2.8.1-nesso.2/`

File presenti:

| File | Byte | MD5 |
| --- | ---: | --- |
| `firmware-arduino-nesso-n1-2.8.1-nesso.2.bin` (`app0`) | 2710176 | `6550b9b88ac179210529a69c824a4877` |
| `firmware-arduino-nesso-n1-2.8.1-nesso.2.factory.bin` | 2775712 | `8e5b04ed3bda87732d6085309fc1a478` |
| `littlefs-arduino-nesso-n1-2.8.1-nesso.2.bin` (`spiffs`) | 1572864 | `96595993ad073851a1d22f8d9301b63c` |

Manifest:

- `firmware-2.8.1-nesso.2.json`: release manifest con target
  `arduino-nesso-n1` / `esp32c6`.
- `firmware-arduino-nesso-n1-2.8.1-nesso.2.mt.json`: manifest target con
  offset delle partizioni.
- `release_notes.md`.

Origine: release `v2.8.1-beta` del repo firmware, asset rinominati. Il manifest
ufficiale della release **non contiene alcun file OTA**: la partizione
`app1`/`flashApp` (640 KB) resta vuota. Un payload OTA era stato aggiunto per
errore ed è stato rimosso; l'app è 2.7 MB e non ci starebbe.

### Cloudflare Pages

- Progetto: `nesso-n1-flasher`
- URL produzione: <https://nesso-n1-flasher.pages.dev>
- Deploy: direct upload con Wrangler (`npx wrangler pages deploy`), non
  collegato a Git.
- Il progetto è stato creato una sola volta con `--force` perché Wrangler
  4.171 tentava la delega a Cloudflare Workers e cercava `pnpm` nel `PATH`.
  I deploy successivi non usano `--force`.
- Wrangler ha creato un `pnpm-workspace.yaml` indesiderato che rompeva
  `pnpm generate` con `ERROR packages field missing or empty`. Il file è stato
  spostato in `/tmp/pnpm-workspace.yaml.wrangler-artifact`; se ricompare va
  rimosso o spostato fuori dal repo.

### GitHub

- Fork rinominato in `meshtastic-arduino-nesso-web-flasher`.
- Descrizione, homepage (`https://nesso-n1-flasher.pages.dev`) e topics
  impostati.
- README con link al flasher ripetuto in più punti.
- I workflow GitHub Actions sui fork sono disabilitati di default; i test
  vengono eseguiti in locale.

## Cosa è stato verificato (e come)

- `COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm test:run`:
  **345 test passati, 26 file**.
- `COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm generate`:
  build statica completata in `.output/public`.
- Verifica HTTP sulla produzione:
  - home, release manifest, target manifest, app, factory, littlefs, SVG: `200`;
  - `mt-esp32c6-ota.bin`: `404` dopo la rimozione.
- MD5 dei file scaricati dal sito confrontati con i file locali: identici.
- `git diff --check`: nessun errore di whitespace.
- Flash reale: l'utente ha confermato che il flasher ha funzionato.
- Dopo il salvataggio impostazioni il device si è bloccato per circa 4 minuti;
  dopo aver dissociato/riassociato il Bluetooth l'utente ha riportato reboot
  veloce e funzionamento regolare.

## Cosa NON è verificato

- Stabilità a lungo termine della beta 2.8.1 e del Bluetooth su tutti i
  telefoni.
- Tutte le periferiche del Nesso (sensori, touchscreen, ecc.).
- Aggiornamento OTA via `app1`: il payload è intenzionalmente assente.
- Percorso con immagine merged 8 MB completa: non integrato nel flasher.
- Deploy automatico Cloudflare da Git: non configurato.
- Build Cloudflare con `pnpm generate` e `NODE_VERSION=24`: non testata,
  perché si usa direct upload.
- `pnpm lint` completo: fallisce per errori preesistenti upstream; non è usato
  come gate. I file nuovi non hanno errori mirati.
- Il device attuale potrebbe avere ancora il vecchio loader OTA in `app1` dal
  flash precedente; non viene avviato ed è innocuo. Un nuovo
  "Full Erase and Install" lascia `app1` vuota.

## Prossimi passi

1. Monitorare la stabilità della beta; se il reboot lento ricompare, catturare
   il log seriale dal flasher.
2. Se serve un recupero, usare l'immagine merged 8 MB della release
   `v2.8.1-beta` (MD5 `b6f89daf8ad9cbe5d66cdb38dd016a22`) o la precedente
   `v2.8.1-alpha` (MD5 `eaa1b229b510c62cd4320897f42683d1`).
3. Valutare se aggiungere al flasher una build precedente come fallback.
4. Valutare il collegamento Git di Cloudflare Pages per il deploy automatico
   (build `pnpm generate`, output `.output/public`, `NODE_VERSION=24`).
5. A ogni nuova release firmware: aggiornare gli asset, il manifest e
   `utils/customFirmware.ts`, poi build, deploy e test.

## Regole di sicurezza specifiche

- Non eseguire flash, `esptool` o "Full Erase and Install" senza richiesta
  esplicita dell'utente: il flash cancella le impostazioni.
- Non aggiungere payload in `app1`/`flashApp`: la partizione è da 640 KB e
  l'app è da 2.7 MB.
- Non cancellare `public/firmware/` né modificare la tabella delle partizioni
  senza backup e verifica MD5.
- Non inserire token, email, account ID o percorsi personali nel repo.
- Non leggere né stampare `.env`, `auth.json` o file di credenziali.
- Non eseguire `git push`, `git reset --hard` o cancellazioni senza consenso.
- Non modificare `~/.config/opencode/AGENTS.md` da questo progetto.
