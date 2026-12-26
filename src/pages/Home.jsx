import { Compass, Gauge, Sparkles } from 'lucide-react'
const features = [
  [Compass, 'Interest Analysis', 'Understand your interests and identify suitable career domains.'],
  [Gauge, 'Skill Assessment', 'Evaluate your skills and strengths.'],
  [Sparkles, 'Career Recommendations', 'Discover careers that align with your profile.']
]
const steps = ['Answer a few questions.', 'Analyze your interests and skills.', 'Discover suitable career options.']
const left = ['Coding', 'Maths', 'Design', 'Business']
const right = ['Developer', 'Data Scientist', 'UI/UX', 'Analyst']
const y = (i) => 50 + i * 80

function Network() {
  return (
    <svg viewBox="0 0 440 340" className="w-full" role="img" aria-label="Neural network linking interests to careers">
      <defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" x2="440"><stop stopColor="#8B5CF6" /><stop offset="1" stopColor="#06B6D4" /></linearGradient></defs>
      {left.map((_, i) => [0, 1, 2].map((m) => (
        <g key={`${i}-${m}`} stroke="url(#g)" fill="none">
          <path className={(i + m) % 3 === 0 ? 'signal' : ''} opacity=".5" d={`M110 ${y(i)} L220 ${90 + m * 80}`} />
          <path opacity=".3" d={`M220 ${90 + m * 80} L330 ${y(i)}`} />
        </g>
      )))}
      {[0, 1, 2].map((m) => <circle key={m} cx="220" cy={90 + m * 80} r="13" fill="#1E293B" stroke="url(#g)" strokeWidth="3" />)}
      {left.map((t, i) => [[10, t], [330, right[i]]].map(([x, label]) => (
        <g key={label}><rect x={x} y={y(i) - 18} width="100" height="36" rx="18" fill="#1E293B" stroke="#ffffff25" />
          <text x={x + 50} y={y(i) + 4} textAnchor="middle" fill="#F8FAFC" fontSize="12">{label}</text></g>
      )))}
    </svg>
  )
}

export default function Home({ start, learnMore }) {
  return (
    <>
      <section className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Discover Your Ideal Career Path with AI</h1>
          <p className="mt-5 text-lg text-muted">Explore career opportunities that match your interests, skills, and academic strengths. Get personalized career recommendations and take the first step toward your future.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={start} className="btn-main">Get Career Recommendations</button>
            <button onClick={learnMore} className="btn-ghost">Learn More</button>
          </div>
        </div>
        <div className="rounded-full bg-[radial-gradient(circle,#8B5CF633,transparent_70%)]"><Network /></div>
      </section>
      <section id="about" className="grid scroll-mt-20 gap-5 md:grid-cols-3">
        {features.map(([Icon, title, text]) => (
          <article key={title} className="glass p-6 transition hover:-translate-y-1 hover:border-primary/60">
            <Icon className="text-accent" />
            <h2 className="mt-4 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </article>
        ))}
      </section>
      <section className="mt-20">
        <h2 className="text-2xl font-bold">How It Works</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent font-bold text-accent">{i + 1}</span>{s}
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
