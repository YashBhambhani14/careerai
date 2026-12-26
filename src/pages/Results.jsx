import { useState } from 'react'
import CareerCard from '../components/CareerCard'
import CareerDetails from '../components/CareerDetails'

export default function Results({ results, retry }) {
  const [open, setOpen] = useState(null)
  return (
    <section className="py-10">
      <h1 className="text-3xl font-bold">Your top three careers</h1>
      <p className="mt-2 text-muted">Scored on interests (40%), skills (30%), academic background (20%) and work environment (10%).</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {results.map((c, i) => <CareerCard key={c.title} career={c} best={i === 0} onView={() => setOpen(c)} />)}
      </div>
      <div className="mt-8 text-center"><button onClick={retry} className="btn-main">Try Again</button></div>
      {open && <CareerDetails career={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
