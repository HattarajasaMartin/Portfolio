import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Stars from '@/components/Stars'
import CustomCursor from '@/components/CustomCursor'

export const dynamic = 'force-static'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Stars />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer>
        <p>
          Dirancang & Dibangun dengan ♥ oleh{' '}
          <strong style={{ color: 'var(--teal)' }}>Martin Hatta Rajasa</strong>
          {' '}— {new Date().getFullYear()}
        </p>
      </footer>
    </>
  )
}