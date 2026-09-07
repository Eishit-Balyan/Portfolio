import { useEffect, useState } from 'react'

export function StatusBar() {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 30_000)
    return () => clearInterval(t)
  }, [])

  return (
    <footer className="relative z-20 glass-nav px-6 py-3 text-[11px] text-text-dim">
      <div className="mx-auto flex max-w-[1440px] w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
            SYS_ONLINE
          </span>
          <span className="opacity-40">|</span>
          <span>CRT_SWEEP: ACTIVE</span>
          <span className="opacity-40">|</span>
          <span>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — ready.
          </span>
        </div>
        <span className="tracking-wider opacity-80">© {new Date().getFullYear()} Joshua Dev — all rights reserved.</span>
      </div>
    </footer>
  )
}
