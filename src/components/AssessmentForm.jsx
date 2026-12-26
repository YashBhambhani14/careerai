import { useState } from 'react'
import { Check } from 'lucide-react'
import { options } from '../data/careers'

const groups = [
  ['interests', 'Interests (select any)', true],
  ['skills', 'Skills (select any)', true],
  ['environments', 'Preferred work environment (select any)', true],
  ['preference', 'Career preference (select one)', false]
]

export default function AssessmentForm({ onSubmit }) {
  const [form, setForm] = useState({ background: '', interests: [], skills: [], environments: [], preference: '' })
  const [tried, setTried] = useState(false)
  const missing = Object.keys(form).filter((k) => !form[k].length)

  const pick = (key, value, multi) => setForm((f) => ({
    ...f,
    [key]: !multi ? value : f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value]
  }))
  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!missing.length) onSubmit(form)
  }
  const error = (key) => tried && missing.includes(key) && <p role="alert" className="mt-2 text-sm text-rose-400">Please answer this question.</p>

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="glass p-5">
        <label htmlFor="bg" className="font-semibold">Academic background</label>
        <select id="bg" value={form.background} onChange={(e) => pick('background', e.target.value)} className="mt-3 w-full rounded-xl border border-white/15 bg-ink p-3">
          <option value="">Select your background</option>
          {options.background.map((o) => <option key={o}>{o}</option>)}
        </select>
        {error('background')}
      </div>
      {groups.map(([key, label, multi]) => (
        <fieldset key={key} className="glass p-5">
          <legend className="sr-only">{label}</legend>
          <p aria-hidden="true" className="mb-3 font-semibold">{label}</p>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {options[key].map((o) => {
              const on = multi ? form[key].includes(o) : form[key] === o
              return (
                <button type="button" key={o} aria-pressed={on} onClick={() => pick(key, o, multi)}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left text-sm transition hover:border-accent ${on ? 'border-primary bg-primary/20' : 'border-white/10'}`}>
                  {o}{on && <Check size={16} className="shrink-0 text-accent" />}
                </button>
              )
            })}
          </div>
          {error(key)}
        </fieldset>
      ))}
      {tried && missing.length > 0 && <p role="alert" className="text-center text-rose-400">Answer the highlighted questions to continue.</p>}
      <button type="submit" className="btn-main w-full">Generate Career Recommendations</button>
    </form>
  )
}
