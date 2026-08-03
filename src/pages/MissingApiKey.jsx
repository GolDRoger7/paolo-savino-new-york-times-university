import './MissingApiKey.css'

// Schermata mostrata quando la variabile VITE_NYT_API_KEY non e' impostata.
// Guida l'utente/sviluppatore a configurare la chiave.
export default function MissingApiKey() {
  return (
    <div className="page container apikey">
      <h1 className="apikey__title">Manca la API key del New York Times</h1>
      <p className="apikey__text">
        Per mostrare le notizie serve una chiave gratuita della{' '}
        <strong>Top Stories API</strong>. Configurala così:
      </p>
      <ol className="apikey__steps">
        <li>
          Registrati su{' '}
          <a
            href="https://developer.nytimes.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            developer.nytimes.com
          </a>{' '}
          e crea una nuova App abilitando la <em>Top Stories API</em>.
        </li>
        <li>
          Nella cartella del progetto crea un file <code>.env</code> (puoi
          copiare <code>.env.example</code>).
        </li>
        <li>
          Inserisci la riga:{' '}
          <code>VITE_NYT_API_KEY=la-tua-chiave</code>
        </li>
        <li>
          Riavvia il server di sviluppo con <code>npm run dev</code>.
        </li>
      </ol>
    </div>
  )
}
