import { lazy, Suspense, useState } from 'react'
import AnimatedBackground from './components/layout/AnimatedBackground'
import BackToTop from './components/layout/BackToTop'
import CursorGlow from './components/layout/CursorGlow'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Preloader from './components/layout/Preloader'
import ScrollProgress from './components/layout/ScrollProgress'
import About from './components/sections/About'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'

/**
 * Everything below the fold is code-split: the first paint only needs the
 * hero, about and projects bundles. The fallback reserves height so lazy
 * boundaries never cause a layout jump while scrolling.
 */
const Experience = lazy(() => import('./components/sections/Experience'))
const Timeline = lazy(() => import('./components/sections/Timeline'))
const Achievements = lazy(() => import('./components/sections/Achievements'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Activity = lazy(() => import('./components/sections/Activity'))
const Contact = lazy(() => import('./components/sections/Contact'))

/** Height placeholder so deferred sections do not shift the page. */
function SectionFallback() {
  return <div className="h-[60vh]" aria-hidden="true" />
}

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <Preloader onDone={() => setReady(true)} />

      <AnimatedBackground />
      <CursorGlow />
      <ScrollProgress />

      {/* Keyboard users get straight to the content */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-elevated focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className={ready ? '' : 'pointer-events-none'}>
        <Hero />
        <About />
        <Projects />

        <Suspense fallback={<SectionFallback />}>
          <Experience />
          <Timeline />
          <Achievements />
          <Skills />
          <Activity />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
