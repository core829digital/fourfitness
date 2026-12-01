import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { MobileCTA } from './components/layout/MobileCTA'
import { Preloader } from './components/layout/Preloader'
import { useLenis } from './hooks/useLenis'
import { Classes } from './sections/Classes'
import { Club } from './sections/Club'
import { Community } from './sections/Community'
import { Contact } from './sections/Contact'
import { ExperiencePass } from './sections/ExperiencePass'
import { Gifts } from './sections/Gifts'
import { Hero } from './sections/Hero'
import { Journey } from './sections/Journey'
import { Locations } from './sections/Locations'
import { Manifesto } from './sections/Manifesto'
import { Marquee } from './sections/Marquee'
import { Method } from './sections/Method'
import { OffSeason } from './sections/OffSeason'
import { Reformer } from './sections/Reformer'
import { Team } from './sections/Team'
import { Testimonials } from './sections/Testimonials'

export default function App() {
  useLenis()
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-full bg-sand px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Vai al contenuto
      </a>
      <Preloader onDone={onDone} />
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Method />
        <Journey />
        <Reformer />
        <ExperiencePass />
        <Classes />
        <OffSeason />
        <Club />
        <Team />
        <Testimonials />
        <Community />
        <Gifts />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </MotionConfig>
  )
}
