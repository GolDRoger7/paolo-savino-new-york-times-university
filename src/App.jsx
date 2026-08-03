import { Routes, Route } from 'react-router-dom'
import { hasApiKey } from './api/nytApi'
import Header from './components/Header'
import SectionNav from './components/SectionNav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Section from './pages/Section'
import NotFound from './pages/NotFound'
import MissingApiKey from './pages/MissingApiKey'

// Componente radice: definisce il layout comune (testata + nav + footer)
// e le rotte gestite da React Router.
function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <SectionNav />

      <main className="site-main">
        {hasApiKey ? (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/section/:slug" element={<Section />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        ) : (
          // Senza API key mostriamo le istruzioni invece delle notizie.
          <MissingApiKey />
        )}
      </main>

      <Footer />
    </>
  )
}

export default App
