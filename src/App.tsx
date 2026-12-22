import { TopBar } from './components/TopBar'
import { StatusBar } from './components/StatusBar'
import { WindowManager } from './components/WindowManager'
import { StaticBackdrop } from './components/StaticBackdrop'
import { CircuitBackdrop } from './components/CircuitBackdrop'
import { IntroScreen } from './components/IntroScreen'
import { ScrollReveal } from './components/ScrollReveal'
import { MobilePortfolio } from './components/mobile/MobilePortfolio'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Keep the existing workstation for tablet/desktop. Mobile gets a separate site layout. */}
      <div className="hidden min-h-screen flex-col md:flex">
        <StaticBackdrop className="fixed inset-0 z-0" darkBase={true} noiseOpacity={0.3} />
        <CircuitBackdrop />
        <TopBar />
        <main className="relative z-10 flex-1">
          <WindowManager />
        </main>
        <StatusBar />
      </div>
      <div className="md:hidden">
        <MobilePortfolio />
      </div>
      <ScrollReveal />
      <IntroScreen />
    </div>
  )
}
