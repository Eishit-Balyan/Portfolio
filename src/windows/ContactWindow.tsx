export function ContactWindow() {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-2xl leading-tight text-text">
        Let's build something amazing together.
      </h3>
      <p className="max-w-sm text-sm text-text-dim">
        Got a project in mind or just want to connect? I'm always open to new
        opportunities and interesting conversations.
      </p>
      <button className="w-fit border border-accent bg-accent/10 px-4 py-2 text-xs text-accent hover:bg-accent/20">
        [ GET IN TOUCH → ]
      </button>
    </div>
  )
}
