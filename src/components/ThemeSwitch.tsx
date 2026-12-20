import { THEMES, useThemeStore } from '../store/themeStore'

/** Three colour chips. The selected one has a dashed ring. */
export function ThemeSwitch() {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)

  return (
    <div role="radiogroup" aria-label="Colour theme" className="flex items-center gap-1.5">
      {THEMES.map((t) => {
        const on = t.id === theme
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`${t.label} theme`}
            title={`${t.label} theme`}
            onClick={() => setTheme(t.id)}
            className={`size-4 cursor-pointer border transition-transform hover:-translate-y-px focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-accent ${
              on ? 'border-text outline outline-1 outline-offset-2 outline-dashed outline-text-dim' : 'border-black/50'
            }`}
            style={{ backgroundColor: t.color }}
          />
        )
      })}
    </div>
  )
}
