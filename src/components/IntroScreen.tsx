import { useEffect, useLayoutEffect, useState } from 'react'
import DecryptedText from './DecryptedText'
import { INTRO_MS, markIntroSeen, showIntro } from '../lib/intro'

/** Black intro on desktop and mobile. Once per tab; tap or any key skips. */
export function IntroScreen() {
  const [show, setShow] = useState(showIntro)
  const [hello, setHello] = useState(false)

  useLayoutEffect(() => {
    if (!show) return
    const root = document.documentElement
    root.classList.add('intro-active')
    return () => root.classList.remove('intro-active')
  }, [show])

  useEffect(() => {
    if (!show) return
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      markIntroSeen()
      setShow(false)
    }
    const swap = window.setTimeout(() => setHello(true), 2900)
    const end = window.setTimeout(finish, INTRO_MS)
    window.addEventListener('keydown', finish)
    window.addEventListener('click', finish)
    return () => {
      window.clearTimeout(swap)
      window.clearTimeout(end)
      window.removeEventListener('keydown', finish)
      window.removeEventListener('click', finish)
    }
  }, [show])

  if (!show) return null

  return (
    <div className="intro-screen" role="status" aria-label="Portfolio introduction">
      <DecryptedText
        key={hello ? 'hello' : 'hack'}
        parentClassName={hello ? 'intro-hello' : undefined}
        text={hello ? 'Hello Amigo !!' : 'Hacking into the mainframe...'}
        animateOn="inViewHover"
        effect="scramble"
        sequential
        revealDirection="start"
        speed={60}
        maxIterations={10}
        hoverRadius={100}
        scrambleColor="#2bb673"
        loop={false}
        loopDelay={2000}
        useOriginalCharsOnly={false}
        characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
        className="revealed"
        encryptedClassName="encrypted"
        clickMode="once"
      />
      <span className="intro-skip-hint">TAP OR PRESS ANY KEY TO SKIP</span>
    </div>
  )
}
