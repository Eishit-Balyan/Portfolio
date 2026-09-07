export function PortraitWindow() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Replace with your own portrait photo under /public/portrait.jpg */}
      <div className="aspect-[4/3] w-full border border-border bg-[url('/portrait.jpg')] bg-cover bg-center" />

      <div className="border border-border bg-bg p-4 text-xs leading-relaxed text-text-dim">
        <span className="text-accent">const</span> developer = {'{'}
        <br />
        &nbsp;&nbsp;code: <span className="text-accent">'TypeScript'</span>,
        <br />
        &nbsp;&nbsp;build: <span className="text-accent">'React'</span>,
        <br />
        &nbsp;&nbsp;deploy: <span className="text-accent">'Vercel'</span>,
        <br />
        &nbsp;&nbsp;passion: <span className="text-accent">'Solving problems'</span>
        <br />
        {'}'}
      </div>
    </div>
  )
}
