# NOTE — Flasher web per Arduino Nesso N1

## Sessione 2026-12-27 - scelta della versione (2.8.4 e 2.8.3)

Richiesta del proprietario: permettere di scegliere la versione nel flasher. Il 2026-12-27 il proprietario ha approvato commit, push e deploy.
- Pubblicato: commit `237d9ad` su `main`; deploy Cloudflare Pages `4739927e` (https://nesso-n1-flasher.pages.dev). Deploy precedente, per tornare indietro: `07d16b4a`.
- Comandi del deploy: `rsync -a --delete --exclude=models/ .output/public/ .output/deploy/` e `wrangler pages deploy .output/deploy --project-name nesso-n1-flasher --branch main --commit-dirty=true`. Il primo tentativo e fallito perche il server di autenticazione Cloudflare non rispondeva; il secondo e riuscito.
- Verificato sul sito live: i 12 file di `2.8.4-nesso.1` e `2.8.3-nesso.1` hanno MD5 uguale al repo e il bundle contiene entrambe le versioni.

- `utils/customFirmware.ts`: elenco `NESSO_RELEASES` e `getNessoFirmwareBase()`; `utils/firmwareUrl.ts` e `stores/firmwareStore.ts` usano l'elenco.
- Nuova cartella `public/firmware/2.8.4-nesso.1/`, con gli stessi binari della release GitHub `v2.8.4-nesso.1`.
- Nuovo test `utils/customFirmware.test.ts`. Aggiornati `README.md` e `AGENTS.md`.
- Verificato: `pnpm test:run` 524 test superati (33 file); `pnpm generate` OK (Node 24, pnpm 9.15.9).
- Non verificato: menu nel browser, flash dal flasher.

## Sessione 2026-12-19 - allineamento a upstream e firmware 2.8.3-nesso.1

Obiettivo: portare il flasher all'ultima versione di `meshtastic/web-flasher` e servire il firmware Nesso basato su Meshtastic 2.8.3. Decisioni del proprietario: lavoro su un ramo separato, merge (non rebase), Node 24 e pnpm 9.15.9 senza installazioni globali, nessun push e nessun deploy senza una decisione presa insieme (il deploy su Cloudflare Pages e un caricamento diretto con un token del proprietario, che nessun agente cerca o salva).

Stato: ramo locale `update-2.8.3` (da `main`, non pubblicato; `main` e origin invariati).
- Commit `0a709bb`: `NOTE.md` della revisione precedente.
- Commit `141f990`: merge di `upstream/main` (`c6e0b6d`, 63 commit e 288 file di differenza, Nuxt 4.6). Unico conflitto: `stores/deviceStore.ts` in `fetchList()`: tenuta la versione Nesso (lista dispositivi locale `[NESSO_DEVICE]`) e scartata la nuova chiamata `fetchMaintenanceUf2()` (immagini di manutenzione di altre schede, rete esterna). Gli altri file toccati da entrambi (`components/Firmware.vue`, `stores/firmwareStore.ts`, `i18n/locales/*.json`, `package.json`) si sono uniti senza conflitti e i ganci Nesso risultano presenti (`NESSO_FIRMWARE` in `fetchList()` di `firmwareStore.ts`, `NESSO_FIRMWARE_BASE` in `utils/firmwareUrl.ts`).
- Nuovo firmware (commit successivo): cartella `public/firmware/2.8.3-nesso.1/` con `.bin` (app0), `.factory.bin`, `littlefs...bin`, `firmware-arduino-nesso-n1-2.8.3-nesso.1.mt.json`, `firmware-2.8.3-nesso.1.json`, `release_notes.md`; `utils/customFirmware.ts` punta a `2.8.3-nesso.1`; README aggiornato. La cartella `public/firmware/2.8.1-nesso.2/` e rimasta (non cancellare senza backup). I binari vengono da `releases/v2.8.3-nesso.1/` dell'archivio (build `2.8.3.65961e2`); nel `.mt.json` del flasher sono stati tenuti `hwModel 255` e immagine `nesso_n1.svg` come nella versione precedente (il firmware si presenta ancora come `PRIVATE_HW`).

Comandi (dalla radice del repo, con `PATH=$HOME/.n/n/versions/node/24.24.0/bin:$PATH`; Node 24 installato con `N_PREFIX=$HOME/.n n install 24`, senza attivarlo):
- `npx --yes pnpm@9.15.9 install --frozen-lockfile` (circa 540 MB di `node_modules`).
- `npx --yes pnpm@9.15.9 test:run` -> 32 file, 521 test superati.
- `npx --yes pnpm@9.15.9 generate` -> build OK, output in `.output/public`.
- Verifica: server locale `python3 -m http.server` su `.output/public`; i 6 file di `/firmware/2.8.3-nesso.1/` rispondono 200 con MD5 identico a quello del repo. Il service worker generato (`sw.js`) non mette in cache i binari del firmware.

Pubblicazione (2026-12-19, autorizzata dal proprietario): `main` aggiornato su GitHub (`e6abe9c`, comprende il merge di upstream e la rimozione dei file di configurazione di strumenti AI portati da upstream) e deploy su Cloudflare Pages, progetto `nesso-n1-flasher`, deployment `07d16b4a` (https://07d16b4a.nesso-n1-flasher.pages.dev), ora anche su https://nesso-n1-flasher.pages.dev. Deploy precedente in produzione, per tornare indietro: `7901908b-bd65-4c7b-9827-616cf233e770`. Verifica sul sito live: i file di `/firmware/2.8.3-nesso.1/` e il manifest della 2.8.1 rispondono 200 con MD5 identico al repo; il bundle JS contiene `2.8.3-nesso.1`; `/models/` ora risponde 404.
Come si e fatto il deploy: la cartella `.output/public` pesa 129 MB (103 MB di `models/` 3D di upstream, mai usati perche `images` del Nesso contiene solo SVG) e dalla linea del proprietario (circa 0,4 MB/s in invio) il caricamento si bloccava a 45 file. Si e caricata una copia senza `models/`: `cp -r .output/public <dir>; rm -rf <dir>/models; PATH=$HOME/.n/n/versions/node/24.24.0/bin:$PATH CI=true wrangler pages deploy <dir> --project-name nesso-n1-flasher --branch main --commit-dirty=true < /dev/null` (209 file, circa 26 MB, 48 s). Non usare un `timeout` corto e controllare sempre l'esito reale (codice di uscita e lista deploy), non il solo testo a video. Il token di Cloudflare e gestito da Wrangler fuori dal repo e non e mai stato letto.

Non verificato: apertura del sito in un browser con Web Serial; flash dal flasher aggiornato su una scheda; comportamento della PWA dopo un aggiornamento (punto 4 delle note precedenti rimasto aperto); le altre note aperte (primo flash, fix selettivi) sono in parte superate dal merge.

Prossimi passi: provare il flasher online con Chrome/Edge e una scheda ("Full Erase and Install" al primo flash).

## Stato attuale

- Flasher online: <https://nesso-n1-flasher.pages.dev>
- Repo fork: <https://github.com/chinderdelis/meshtastic-arduino-nesso-web-flasher>
- Branch: `main`; cartella: `/home/anto/progetti/nesso/meshtastic/web-flasher`
- Il device è stato flashato con successo dall'utente; il flasher è considerato operativo.
- 2026-12-16: revisione del codice per una segnalazione generica di malfunzionamento
  ("non ha funzionato a dovere"), senza sintomo preciso. Nessun file di codice è stato
  modificato. Gli interventi individuati sono annotati in
  "Correzioni individuate e da fare (2026-12-16)".
- 2026-12-17: punto 1 (clean install/UI) **archiviato** su indicazione dell'utente:
  test su Nesso reale con "Full Erase and Install" riuscito e flasher considerato
  funzionante. Nessun fix applicato e nessun file di codice modificato. I punti 2-5
  restano da fare.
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

## Revisione per segnalazione di malfunzionamento (2026-12-16)

Contesto: una persona ha riferito che il flasher "non ha funzionato a dovere",
senza indicare sintomo, browser, sistema operativo o messaggio. All'autore il
flasher funziona. Questa revisione è quindi un controllo del codice, non la
riproduzione di un guasto.

### Cosa è stato verificato (e come)

- Binari serviti dal sito: i MD5 di
  `public/firmware/2.8.1-nesso.2/firmware-arduino-nesso-n1-2.8.1-nesso.2.bin`,
  `.factory.bin` e `littlefs-...bin` coincidono con gli asset della release
  `releases/v2.8.1-beta/` dell'archivio (comando `md5sum`).
- `factory.bin` scritto a `0x0` + littlefs scritto a `0x670000` ricostruiscono
  esattamente l'immagine merged 8 MB ufficiale (confronto byte per byte in
  Python), quindi il percorso "Full Erase and Install" usa gli stessi dati
  della release.
- Manifest e URL serviti dal sito live: index, `firmware-2.8.1-nesso.2.json`,
  `.mt.json`, `.bin`, `.factory.bin`, littlefs e SVG rispondono `200`.
- `git -C repos/meshtastic-arduino-nesso-web-flasher status --short --branch`:
  al momento della revisione `main...origin/main [avanti 1]`; in seguito è stato
  creato il commit locale `fd9dedd` (solo note).
- 2026-12-17: su Nesso reale l'utente ha eseguito "Full Erase and Install" con
  esito funzionante; su questa base il punto 1 è stato archiviato. La sessione
  non ha ispezionato la UI del browser.
- 2026-12-17: con il Nesso collegato su `/dev/ttyACM1` (Espressif USB
  JTAG/serial debug unit, `303a:1001`) ho letto il log seriale per 8 secondi in
  sola lettura, senza inviare byte: solo righe runtime (`touchscreen1 action
  TAP`, `SX126x AGC reset: warm sleep + Calibrate(0x7F)`), nessun boot log.

### Problemi individuati nel codice (da NON correggere ora)

1. Clean install che resta "in corso" (bug più concreto).
   - Dove: `stores/firmwareStore.ts:909` e `stores/firmwareStore.ts:1113`,
     condizione `if (written === total && fileIndex > 1) this.isFlashing = false`.
   - Perché: era scritta per i tre file upstream (app indice 0, OTA indice 1,
     filesystem indice 2). Il manifest del Nesso ha solo due file (factory
     indice 0, littlefs indice 1), quindi la condizione non scatta mai:
     `isFlashing` resta `true`, la barra resta al 100%, "Start Over" non
     compare e la scheda sembra bloccata. Il device è comunque stato scritto,
     perché `trackDownload` viene chiamato dopo `writeFlash`.
   - Test esistente: `stores/firmwareStore.telemetry.test.ts:274` descrive il
     caso ("guard never fires") ma non controlla `isFlashing`.
   - Nota: non è stato riprodotto su hardware; è un'analisi statica del codice.
   - **Stato 2026-12-17: archiviato.** Il test hardware dell'utente con "Full Erase
     and Install" è riuscito e il flasher è considerato funzionante. Non è stato
     applicato alcun fix. Eventuale stato UI non ispezionato dalla sessione.
2. Etichetta partizione sbagliata durante il clean install.
   - Dove: `components/targets/Esp32.vue:237` e seguenti.
   - Perché: l'indice 1 viene mostrato come "OTA", ma per il Nesso il secondo
     file è il filesystem (littlefs). Errore solo cosmetico.
3. Primo flash poco guidato.
   - `shouldCleanInstall` parte da `false` (`stores/firmwareStore.ts:155`):
     un Nesso appena scartato, o con firmware Arduino, rischia di essere
     flashato con "Update" (solo `app0` a `0x10000`) invece che con "Full Erase
     and Install". `public/firmware/2.8.1-nesso.2/release_notes.md` non dice
     esplicitamente che al primo flash serve il full erase.
   - Ipotesi non verificata: potrebbe spiegare device non avviato o instabile,
     ma non è stato provato.
4. Possibile OTA residuo.
   - "Update" scrive solo `app0` e non tocca `otadata`. Se `otadata` puntasse a
     `ota_1`/`flashApp` per un OTA precedente, il device potrebbe continuare ad
     avviare la vecchia app1. Non verificato su hardware.
5. Fork indietro rispetto all'upstream.
   - Base del fork: `3c64780`; `meshtastic/web-flasher` `main` è 63 commit
     avanti. Mancano in particolare `9d43f8b` (clean install sicuro da singolo
     `.bin`), `47c8ad5` (revisione sicurezza ESP32), `c4e95b0` (capacità flash
     presa dalla partition table del manifest), `701fdbc` (messaggio quando la
     release non contiene la board) e `ee89212` (preselezione board da
     `?device=`/`?hwModel=`). Non sono la causa diretta del sintomo Nesso, ma
     sono correzioni di sicurezza e robustezza.
6. PWA/service worker inutile e incoerente, verificato sul sito live.
   - `@vite-pwa/nuxt` è attivo (`nuxt.config.ts`, `pwa: {}`), `sw.js` risponde
     `200` e registra Workbox; però `/manifest.webmanifest` risponde `404`
     (verificato con `curl -I`) pur essendo nel precache. Per un flasher
     mono-scopo è una possibile fonte di cache/stato stantio.
7. Documentazione utente incompleta.
   - Il README non ha una procedura passo-passo (Chrome/Edge desktop, cavo
     dati, BOOT+RESET se la porta non appare, "Full Erase and Install" al primo
     flash, dissociazione/riassociazione Bluetooth dopo il flash).
8. Discrepanza di versione solo cosmetica.
   - Il binario firmware contiene `v2.8.1.8e6a88d-dirty` e
     `meshtastic-nesso-build`, mentre il flasher lo chiama `2.8.1-nesso.2`.

### Ipotesi escluse o non applicabili

- Binari corrotti o disallineati: escluso, MD5 e confronto con l'immagine
  merged coincidono.
- File mancanti sul sito: escluso, tutti i file del manifest rispondono `200`.
- Problema di CORS: escluso, i firmware sono same-origin.
- Web Serial su mobile: possibile causa esterna, ma il flasher mostra già il
  warning browser in `app.vue`; non è un difetto del codice Nesso.

### Correzioni individuate (stato al 2026-12-17)

Stato: il punto 1 è **archiviato** su indicazione dell'utente (flasher
funzionante nel test hardware con "Full Erase and Install"); **non va
applicato**. I punti 2-5 restano **da fare**, nessuno applicato. Non toccare il
codice finché non viene richiesto esplicitamente.

1. **[ARCHIVIATO 2026-12-17 — non da fare]** Correggere il completamento del
   clean install in `stores/firmwareStore.ts` (righe 909 e 1113): usare
   l'ultimo indice reale di `filesToFlash` invece di `fileIndex > 1`,
   aggiornare il test `firmwareStore.telemetry.test.ts` per asserire che
   `isFlashing` torni `false` con 2 file e restare compatibili con i 3 file
   upstream. Sistemare anche l'etichetta partizione in
   `components/targets/Esp32.vue`. Archiviato perché il flasher è considerato
   funzionante; nessun fix applicato.
2. Rendere sicuro e chiaro il primo flash: indicare "Full Erase and Install" al
   primo flash in `public/firmware/2.8.1-nesso.2/release_notes.md` e nel
   README; valutare se cambiare il default di `shouldCleanInstall`.
3. Portare selettivamente i fix upstream `9d43f8b`, `47c8ad5`, `c4e95b0`,
   `701fdbc` (niente rebase completo: cambierebbe Nuxt e le dipendenze).
4. Disattivare o correggere la PWA (`@vite-pwa/nuxt`) e verificare che la build
   non produca più `sw.js`.
5. Aggiungere al README una procedura passo-passo per l'utente.
6. Verifiche quando si procederà: `git diff --check`,
   `COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm test:run`,
   `corepack pnpm generate`, controllo HTTP dei file e MD5.
7. Il deploy è direct upload su Cloudflare Pages: un push su GitHub non
   aggiorna il sito. Il redeploy va fatto solo su richiesta esplicita.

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
