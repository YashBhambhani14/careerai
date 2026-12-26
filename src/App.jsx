import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Assessment from './pages/Assessment'
import Results from './pages/Results'
import { recommend } from './utils/recommendationEngine'

export default function App() {
  const [page, setPage] = useState('home')
  const [section, setSection] = useState(null)
  const [results, setResults] = useState([])

  const go = (next, target = null) => { setPage(next); setSection({ id: target }) }
  useEffect(() => {
    if (!section) return
    if (section.id) document.getElementById(section.id)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [section])

  const start = () => go('assessment')
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar go={go} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5">
        {page === 'home' && <Home start={start} learnMore={() => go('home', 'about')} />}
        {page === 'assessment' && <Assessment onSubmit={(a) => { setResults(recommend(a)); go('results') }} />}
        {page === 'results' && <Results results={results} retry={start} />}
      </main>
      <Footer />
    </div>
  )
}
