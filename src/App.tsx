import { TopBar } from './components/TopBar'
import { StatusBar } from './components/StatusBar'
import { WindowManager } from './components/WindowManager'
import { RetroOverlay } from './components/RetroOverlay'
import { StaticBackdrop } from './components/StaticBackdrop'

export default function App() {
  return (
    <div className="flex h-screen w-screen items-center justify-center p-2 md:p-4 lg:p-5">
      <div className="crt-barrel-v w-full h-full shadow-[0_0_100px_rgba(88,224,127,0.05)]">
        <div className="crt-barrel-h w-full h-full min-h-0">
          <div className="crt-monitor-bezel h-full flex flex-col min-h-0">
            <div className="crt-monitor-depth flex-1 min-h-0">
              <div className="crt-barrel-v h-full min-h-0">
                <div className="crt-barrel-h h-full min-h-0">
                  <div className="crt-monitor-screen relative flex h-full flex-col overflow-x-hidden text-text min-h-0">
                    <StaticBackdrop
                      className="absolute inset-0 z-[2]"
                      darkBase={true}
                      noiseOpacity={0.3}
                    />
                    <RetroOverlay />
                    <TopBar />
                    <main className="relative z-10 flex-1 overflow-y-auto min-h-0">
                      <WindowManager />
                    </main>
                    <StatusBar />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
