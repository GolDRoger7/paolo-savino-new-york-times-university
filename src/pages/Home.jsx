import SectionFeed from '../components/SectionFeed'

// Home page: mostra le "Top Stories" generali del NYT (sezione "home").
export default function Home() {
  return (
    <div className="page container">
      <SectionFeed section="home" />
    </div>
  )
}
