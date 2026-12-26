import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function CareerDetails({ career, onClose }) {
  const ref = useRef(null)
  // A native dialog handles focus trapping and the Escape key.
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])
  const sections = [
    ['Career overview', career.description],
    ['Important skills', career.skills.join(', ')],
    ['Typical responsibilities', career.duties.join('. ') + '.'],
    ['Educational qualifications', career.education],
    ['Future opportunities', career.future]
  ]
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="max-h-[85vh] w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-white/10 bg-card p-0 text-text backdrop:bg-black/70">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-bold">{career.title}</h2>
          <button onClick={onClose} aria-label="Close details" className="rounded-lg p-1 hover:bg-white/10"><X /></button>
        </div>
        {sections.map(([title, body]) => (
          <section key={title} className="mt-4">
            <h3 className="font-semibold text-accent">{title}</h3>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </section>
        ))}
      </div>
    </dialog>
  )
}
