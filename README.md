# The New York Times — React Clone

Clone della home del New York Times realizzato in **React**, con le notizie in
tempo reale prese dalla **Top Stories API** ufficiale del NYT.

> Progetto didattico. Non affiliato al New York Times.

- 🔗 **Repository:** https://github.com/GolDRoger7/paolo-savino-new-york-times-university
- 🌐 **Sito online:** https://goldroger7.github.io/paolo-savino-new-york-times-university/

## ✨ Funzionalità

- Replica della home in stile prima pagina: testata, articolo di apertura
  (hero), griglia di articoli e colonna laterale.
- Notizie reali dalla **Top Stories API** del New York Times.
- Navigazione tra 13 sezioni (World, Business, Technology, Sports…).
- Design **responsive** (desktop, tablet, mobile).
- Stati di **caricamento** ed **errore** gestiti, con pulsante "Riprova".
- Pagina **404** per rotte inesistenti.

## 🛠️ Tecnologie

| Tecnologia       | Uso nel progetto                                            |
| ---------------- | ------------------------------------------------------------ |
| **React**        | Libreria UI a componenti                                     |
| **Vite**         | Build tool e dev server                                      |
| **React Router** | Routing tra Home e sezioni (`HashRouter`)                    |
| **Axios**        | Chiamate HTTP all'API del NYT (client centralizzato)         |
| **Context API**  | Stato globale delle notizie con cache per sezione            |
| **React Hooks**  | `useState`, `useEffect`, `useReducer`, custom `useNews`       |
| **Sentry**       | Error tracking in produzione (opt-in via `VITE_SENTRY_DSN`)  |

## 🚀 Avvio in locale (senza Docker)

1. Installa le dipendenze:
   ```bash
   npm install
   ```
2. Crea il file `.env` (copia `.env.example`) e inserisci la tua API key:
   ```
   VITE_NYT_API_KEY=la-tua-chiave
   ```
   La chiave è gratuita: registrati su
   [developer.nytimes.com](https://developer.nytimes.com/), crea una App e
   abilita la **Top Stories API**.
3. Avvia il server di sviluppo:
   ```bash
   npm run dev
   ```

## 📁 Struttura del progetto

```
src/
├── api/          # Client Axios e chiamate all'API NYT
├── components/   # Componenti riutilizzabili (Header, ArticleCard, ...)
├── config/       # Elenco delle sezioni
├── context/      # Context API + reducer per lo stato delle notizie
├── hooks/        # Custom hook useNews
├── monitoring/   # Inizializzazione Sentry
├── pages/        # Pagine (Home, Section, NotFound, ...)
├── utils/        # Funzioni di utilità (formattazione date)
├── App.jsx       # Layout e rotte
└── main.jsx      # Entry point (Router + Provider)
```

---

# 🔧 Ciclo DevOps

Questa sezione documenta il ciclo DevOps completo costruito attorno all'app:
containerizzazione, CI/CD, gestione dei secrets e monitoraggio.

## 1. Esplorazione

### Come funziona l'app

È una **Single Page Application 100% front-end**: un React SPA statico
(build con Vite) che, a runtime nel browser, chiama direttamente la Top
Stories API del New York Times tramite Axios. Non esiste un database, non
esiste un server applicativo scritto da noi: tutto lo "stato" è in memoria
(Context API) e la persistenza è la cache dell'API esterna.

Conseguenza pratica per il ciclo DevOps: **non c'è un backend da
containerizzare separatamente**. Il "back end" di questo progetto è l'API
pubblica del NYT, fuori dal nostro controllo. Per questo il `docker-compose`
non definisce un servizio backend fittizio, ma due varianti dello stesso
front end (dev e build di produzione) — vedi sezione
[Containerizzazione](#2-containerizzazione).

Punto di attenzione notato in fase di analisi: la `VITE_NYT_API_KEY` viene
"bruciata" nel bundle JS a build-time (comportamento standard di Vite per le
variabili con prefisso `VITE_`), quindi è visibile lato client in produzione.
È accettabile per questo progetto perché la Top Stories API del NYT è
pensata per l'uso client-side e ha un piano gratuito con rate-limit blando;
in un progetto reale con una chiave sensibile si introdurrebbe un piccolo
backend/proxy per non esporla mai al browser.

### I 3 ambienti

| Ambiente        | Dove gira                                                        | Scopo                                                                 |
| ---------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Development**  | `docker-compose up frontend-dev` (o `npm run dev`) in locale       | Sviluppo con hot reload, `.env` locale con la propria API key         |
| **Staging**       | `docker-compose --profile staging up frontend-staging` in locale, porta 8080 | Build di produzione (Nginx) testata in locale prima del push su `main`, per validare che l'immagine che finirà in CI sia sana |
| **Production**    | GitHub Pages, URL pubblico                                        | Build automatica generata dalla pipeline CI/CD ad ogni push su `main` |

### Strumenti scelti e motivazione

- **GitHub Actions** invece di GitLab CI: il codice è già ospitato su
  GitHub, quindi Actions gira nello stesso posto senza bisogno di collegare
  un servizio terzo, ha runner gratuiti sufficienti per un progetto
  didattico e si integra nativamente con GitHub Pages (deploy senza token
  esterni, solo `GITHUB_TOKEN`).
- **GitHub Pages** invece di Vercel/Netlify: zero account aggiuntivi da
  creare (si usa l'account GitHub già esistente), deploy pilotato
  interamente dalla pipeline Actions, e il progetto era già predisposto per
  Pages (`vite.config.js` con `base: './'`, `HashRouter` per evitare 404 sui
  refresh). Meno attriti di setup rispetto a collegare un account Vercel o
  Netlify, a parità di risultato (URL pubblico + deploy automatico).
- **UptimeRobot** per l'uptime monitoring: piano gratuito, nessuna carta di
  credito richiesta, controllo ogni 5 minuti con alert via email.
- **Sentry** per l'error tracking: piano gratuito generoso, SDK ufficiale
  per React (`@sentry/react`), integrazione a poche righe.

## 2. Containerizzazione

File coinvolti: [`Dockerfile`](Dockerfile), [`nginx.conf`](nginx.conf),
[`docker-compose.yml`](docker-compose.yml), [`.dockerignore`](.dockerignore).

Il `Dockerfile` è **multi-stage**:

1. **build** (`node:20-alpine`): installa le dipendenze con `npm ci` e
   lancia `npm run build`. La API key viene passata come build-arg (mai
   copiata dentro un file dell'immagine).
2. **serve** (`nginx:1.27-alpine`): contiene solo i file statici generati e
   Nginx. Nessun Node, nessun `node_modules`, nessun sorgente: immagine
   finale piccola e con superficie d'attacco ridotta.

Il `docker-compose.yml` definisce due profili, coerenti con gli ambienti
descritti sopra:

```bash
# Ambiente di sviluppo: Vite dev server con hot reload su http://localhost:5173
docker compose --profile dev up frontend-dev

# Ambiente "staging": build di produzione servita da Nginx su http://localhost:8080
docker compose --profile staging up --build frontend-staging
```

Comandi usati per testare in locale (fuori da compose, per debug rapido):

```bash
# Build dell'immagine di produzione
docker build -t nyt-clone \
  --build-arg VITE_NYT_API_KEY=la-tua-chiave \
  --build-arg VITE_SENTRY_DSN=il-tuo-dsn \
  .

# Avvio del container
docker run -p 8080:80 nyt-clone
# -> http://localhost:8080
```

> Nota: in questo ambiente di lavoro Docker Desktop non era installato, quindi
> il Dockerfile è stato scritto seguendo le best practice (multi-stage,
> `.dockerignore`, immagine `alpine`) ma va **validato in locale dall'autore**
> con i comandi sopra prima del primo push. La pipeline CI (job
> `docker-build`, vedi sotto) esegue comunque una build reale dell'immagine
> ad ogni push, quindi funge anche da rete di sicurezza.

## 3. Sicurezza e gestione secrets

- Le variabili sensibili (`VITE_NYT_API_KEY`, `VITE_SENTRY_DSN`) vivono solo
  in `.env` locale, **mai committato**: `.env` è in [`.gitignore`](.gitignore)
  fin dal primo commit del progetto, quindi non compare nella history di git.
- In CI, le stesse variabili arrivano da **GitHub Secrets**
  (`Settings → Secrets and variables → Actions`), iniettate solo a runtime
  nei job che ne hanno bisogno (`docker-build`, `deploy`).
- GitHub maschera automaticamente ogni valore registrato come secret in
  qualunque riga di log della Action (viene stampato come `***`): non serve
  fare nulla di manuale per nasconderlo, ma va comunque evitato ogni
  `echo`/`print` esplicito di un secret nei workflow.
- Il file `.env.example` (committato) documenta quali variabili servono,
  senza contenere valori reali.

## 4. Pipeline CI

Workflow: [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml).

Si attiva su ogni `push` e `pull_request` verso `main` con due job in
sequenza:

1. **`lint`** — `npm run lint` (oxlint). Se il linting fallisce, il job
   fallisce e lo stage successivo non parte.
2. **`docker-build`** — build reale dell'immagine Docker di produzione
   (soddisfa il requisito "build del container"), senza push su nessun
   registry: serve solo a garantire che il `Dockerfile` sia sempre
   funzionante.

## 5. Pipeline CD e deploy pubblico

Stesso workflow, job **`deploy`**: parte solo se `lint` e `docker-build`
sono verdi **e** l'evento è un push diretto su `main` (non su PR, per non
pubblicare codice non ancora mergiato). Fa la build di produzione con le
variabili prese dai GitHub Secrets e pubblica `dist/` su GitHub Pages con le
action ufficiali (`actions/configure-pages`, `actions/upload-pages-artifact`,
`actions/deploy-pages`).

Risultato: ogni push su `main` che supera lint + build del container arriva
in produzione senza alcun intervento manuale.

## 6. Monitoraggio

### Uptime monitoring — UptimeRobot

Monitor HTTP(S) puntato sull'URL pubblico
(`https://goldroger7.github.io/paolo-savino-new-york-times-university/`),
controllo ogni 5 minuti, alert via email quando il sito passa da **Up** a
**Down**.

**Come interpretare gli alert:**
- **Down** con causa `Connection Timeout` o `5xx` → il deploy Pages potrebbe
  essere fallito o il servizio GitHub Pages ha un disservizio: controllare
  prima la run più recente della Action su GitHub, poi
  [status.github.com](https://www.githubstatus.com/).
- **Down** con causa `404` → probabile problema di path/`base` nella build
  Vite (es. cambio di nome repo senza aggiornare `vite.config.js`).
- **Up** dopo un **Down** → email automatica di recovery: nessuna azione
  necessaria, ma vale la pena controllare quanto è durato il disservizio.

### Error tracking — Sentry

SDK `@sentry/react` inizializzato in [`src/monitoring/sentry.js`](src/monitoring/sentry.js),
attivato solo se `VITE_SENTRY_DSN` è valorizzata (in sua assenza il codice
di Sentry non viene nemmeno incluso nel bundle, grazie al tree-shaking di
Vite: nessun overhead per chi non configura il monitoring).

Per **simulare un errore** ed verificare che venga tracciato: in fondo alla
pagina (footer) c'è il pulsante **"Test monitoraggio errori"**, che lancia
volontariamente un'eccezione non gestita. Dopo averlo cliccato, l'evento
deve comparire nella dashboard Sentry del progetto entro pochi secondi.

**Come interpretare gli alert:**
- Un **nuovo issue** in Sentry con lo stesso messaggio ripetuto molte volte
  in poco tempo → probabile bug sistemico (es. una chiamata API che fallisce
  per tutti gli utenti), non un caso isolato: priorità alta.
- Un issue **"regressed"** (riapparso dopo essere stato marcato risolto) →
  un fix precedente non ha coperto tutti i casi, o è stata reintrodotta una
  regressione in un push successivo.

---

## ✅ Checklist di setup manuale (una tantum)

Passaggi da fare tramite le interfacce web di GitHub / GitHub Pages /
UptimeRobot / Sentry, non automatizzabili da qui:

1. Push del codice sul repository GitHub.
2. `Settings → Secrets and variables → Actions` → creare i secrets
   `VITE_NYT_API_KEY` e `VITE_SENTRY_DSN`.
3. `Settings → Pages` → Source: **GitHub Actions** (non "Deploy from a
   branch").
4. Creare un account [UptimeRobot](https://uptimerobot.com/) gratuito e
   aggiungere un monitor HTTP(S) sull'URL pubblico.
5. Creare un account [Sentry](https://sentry.io/) gratuito, creare un
   progetto React, copiare il DSN nel secret `VITE_SENTRY_DSN` (e in
   `.env` locale per testare in dev).
6. Cliccare il pulsante "Test monitoraggio errori" nel footer del sito e
   verificare che l'evento compaia in Sentry.
