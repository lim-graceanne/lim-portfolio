import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechStack from './components/TechStack'
import Leadership from './components/Leadership'
import Projects from './components/Projects'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
  const [loading, setLoading] = useState(true)

  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!loading) return

    let fadeTimer
    let hideTimer

    const startTime = performance.now()

    const finishLoading = () => {
      const elapsed = performance.now() - startTime
      const remaining = Math.max(1500 - elapsed, 0)

      fadeTimer = setTimeout(() => {
        setFading(true)

        hideTimer = setTimeout(() => {
          setLoading(false)
        }, 500)
      }, remaining)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading, {
        once: true,
      })
    }

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
      window.removeEventListener('load', finishLoading)
    }
  }, [loading])

  return (
    <>
      {loading && <LoadingScreen fading={fading} />}

      <div inert={loading}>
        <Navbar />

        <main>
          <Hero />
          <TechStack />

          <section
            id="about"
            className="min-h-svh bg-neutral p-24"
          >
            About
          </section>

          <Projects />
          <Leadership />

          <section
            id="contact"
            className="min-h-svh bg-neutral p-24"
          >
            Contact
          </section>
        </main>
      </div>
      <Analytics />
    </>
  )
}