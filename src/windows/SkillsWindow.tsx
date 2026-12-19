import { TechShowcase } from '../components/TechShowcase'
import { useWindowStore } from '../store/windowStore'

export function SkillsWindow() {
  const isMaximized = useWindowStore((s) => s.statuses['skills']) === 'maximized'
  return <TechShowcase large={isMaximized} />
}
