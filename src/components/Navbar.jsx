import { BrainCircuit } from 'lucide-react'
export default function Navbar({ go }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <button onClick={() => go('home')} className="flex items-center gap-2 text-lg font-bold">
          <BrainCircuit className="text-accent" /> CareerAI
        </button>
        <div className="flex items-center gap-3 text-sm sm:gap-6">
          <button onClick={() => go('home')} className="text-muted hover:text-text">Home</button>
          <button onClick={() => go('home', 'about')} className="text-muted hover:text-text">About</button>
          <button onClick={() => go('assessment')} className="btn-main !px-3 !py-2">Get Started</button>
        </div>
      </nav>
    </header>
  )
}
