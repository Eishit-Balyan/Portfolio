import { TopBar } from './components/TopBar'
import { StatusBar } from './components/StatusBar'
import { WindowManager } from './components/WindowManager'
import LetterGlitch from './components/LetterGlitch'
import { IntroScreen } from './components/IntroScreen'
import { ScrollReveal } from './components/ScrollReveal'
import { MobilePortfolio } from './components/mobile/MobilePortfolio'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Keep the existing workstation for tablet/desktop. Mobile gets a separate site layout. */}
      <div className="hidden min-h-screen flex-col md:flex">
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          <LetterGlitch
            glitchColors={['#ffffff', '#61dca3']}
            glitchAmount={0.5}
            speed={1}
            flow={0.5}
            clickEffect="tear"
            baseColor="#ffffff"
            fontSize={14}
            spacing={0.6}
            density={0.9}
            baseOpacity={0.16}
            smooth
            edgeFade={0}
            centerFade={0}
            interactive
            cursorRadius={140}
            intro
            lightMode={false}
          />
        </div>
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
