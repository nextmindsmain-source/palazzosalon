import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Silk from './components/Silk'
import { Welcome, Menu, Packages, HoldStone, Salon, Weddings, Words, Visit, Closing, Footer } from './components/Sections'

export default function App() {
  const content = useRef(null)
  const [silkOn, setSilkOn] = useState(false)

  // The silk backdrop only runs once the film has scrolled past.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setSilkOn(entry.isIntersecting))
    io.observe(content.current)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true">
        <Silk
          color="#163c3f"
          sheenColor="#4fbfb8"
          speed={1.4}
          sheen={0.22}
          glow={0.12}
          noiseIntensity={0.6}
          mouseInteraction={false}
          clickRipple={false}
          intro={false}
          paused={!silkOn}
          dpr={1}
        />
      </div>
      <Nav />
      <Hero />
      <main id="main" tabIndex={-1} ref={content} className="relative">
        <Welcome />
        <Menu />
        <Packages />
        <HoldStone />
        <Salon />
        <Weddings />
        <Words />
        <Visit />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
