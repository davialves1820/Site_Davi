import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Cursor from '@/components/Cursor'
import Background from '@/components/Background'
import SmoothScroll from '@/components/SmoothScroll'
import Marquee from '@/components/Marquee'
import ScrollProgress from '@/components/ScrollProgress'
import Highlights from '@/components/Highlights'
import Moments from '@/components/Moments'

const TICKER = 'FULL STACK DEVELOPER — JOÃO PESSOA, PB — LAVID — VLIBRAS — UFPB — CONNECTA CI —  '

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee text={TICKER} />
        <Highlights />
        <About />
        <Moments />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}