import { BarChart3, Bot, Code2, LineChart, Megaphone, Palette, ShieldCheck, Briefcase } from 'lucide-react'
const icons = { 'Software Developer': Code2, 'Data Scientist': BarChart3, 'AI/ML Engineer': Bot, 'UI/UX Designer': Palette, 'Cybersecurity Analyst': ShieldCheck, 'Business Analyst': Briefcase, 'Digital Marketer': Megaphone, 'Financial Analyst': LineChart }

export default function CareerCard({ career, best, onView }) {
  const Icon = icons[career.title]
  return (
    <article className={`glass flex flex-col p-6 transition hover:-translate-y-1 ${best ? '!border-primary shadow-xl shadow-primary/20' : ''}`}>
      <div className="flex items-center justify-between">
        <Icon className="text-accent" size={30} />
        {best && <span className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-700 px-3 py-1 text-xs font-semibold">Best match</span>}
      </div>
      <h2 className="mt-4 text-xl font-bold">{career.title}</h2>
      <p className="mt-2 text-sm text-muted">{career.description}</p>
      <p className="mt-4 text-3xl font-extrabold">{career.score}% <span className="text-sm font-normal text-muted">compatible</span></p>
      <div role="progressbar" aria-label="Compatibility" aria-valuenow={career.score} aria-valuemin="0" aria-valuemax="100" className="mt-2 h-2 rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${career.score}%` }} />
      </div>
      <h3 className="mt-4 text-sm font-semibold">Why this career</h3>
      <p className="mb-5 mt-1 text-sm text-muted">{career.reasons.join(' ')}</p>
      <button onClick={onView} className="btn-ghost mt-auto">View Details</button>
    </article>
  )
}
