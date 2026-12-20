import { TopBar } from './components/TopBar'
import { StatusBar } from './components/StatusBar'
import { WindowManager } from './components/WindowManager'
import { StaticBackdrop } from './components/StaticBackdrop'
import { BootScreen } from './components/BootScreen'

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text">
      <StaticBackdrop className="fixed inset-0 z-0" darkBase={true} noiseOpacity={0.3} />
      <TopBar />
      <main className="relative z-10 flex-1">
        <WindowManager />
      </main>
      <StatusBar />
      <BootScreen />
    </div>
  )
}
