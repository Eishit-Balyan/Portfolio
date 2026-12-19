export function PortraitWindow() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="overflow-hidden rounded border border-border bg-surface-elevated aspect-[4/3] w-full">
        <img
          src="/portrait.jpg"
          alt="Joshua portrait"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded border border-border bg-surface-elevated/40 p-3.5 text-xs">
        <div>
          <dt className="font-mono text-[11px] text-text-dim">Primary</dt>
          <dd className="mt-0.5 font-medium text-text">TypeScript, React</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-text-dim">Backend</dt>
          <dd className="mt-0.5 font-medium text-text">Node.js, MongoDB</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-text-dim">Styling</dt>
          <dd className="mt-0.5 font-medium text-text">Tailwind CSS</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-text-dim">Focus</dt>
          <dd className="mt-0.5 font-medium text-accent">Web & Security</dd>
        </div>
      </dl>
    </div>
  )
}
