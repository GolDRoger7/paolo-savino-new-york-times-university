# The New York Times — React Clone

Clone della home del New York Times realizzato in **React**, con le notizie in
tempo reale prese dalla **Top Stories API** ufficiale del NYT.

> Progetto didattico. Non affiliato al New York Times.

- 🔗 **Repository:** https://github.com/GolDRoger7/paolo-savino-new-york-times-university
- 🌐 **Sito online:** https://goldroger7.github.io/paolo-savino-new-york-times-university/ _(attivo dopo il deploy su GitHub Pages)_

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
| ---------------- | ---------------------------------------------------------- |
| **React**        | Libreria UI a componenti                                   |
| **Vite**         | Build tool e dev server                                    |
| **React Router** | Routing tra Home e sezioni (`HashRouter`)                  |
| **Axios**        | Chiamate HTTP all'API del NYT (client centralizzato)       |
| **Context API**  | Stato globale delle notizie con cache per sezione          |
| **React Hooks**  | `useState`, `useEffect`, `useReducer`, custom `useNews`    |

## 🚀 Avvio in locale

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

## 🌐 Deploy su GitHub Pages

```bash
npm run deploy
```

Lo script fa la build e pubblica la cartella `dist` sul branch `gh-pages`.

## 📁 Struttura del progetto

```
src/
├── api/          # Client Axios e chiamate all'API NYT
├── components/   # Componenti riutilizzabili (Header, ArticleCard, ...)
├── config/       # Elenco delle sezioni
├── context/      # Context API + reducer per lo stato delle notizie
├── hooks/        # Custom hook useNews
├── pages/        # Pagine (Home, Section, NotFound, ...)
├── utils/        # Funzioni di utilità (formattazione date)
├── App.jsx       # Layout e rotte
└── main.jsx      # Entry point (Router + Provider)
```
