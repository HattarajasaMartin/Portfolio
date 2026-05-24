'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const innerRef = useRef<HTMLDivElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    let raf: number

    const animate = () => {
      frame++

      if (blob1Ref.current) {
        const x = Math.sin(frame * 0.018) * 60
        const y = Math.cos(frame * 0.014) * 45
        const s = 1 + Math.sin(frame * 0.012) * 0.25
        blob1Ref.current.style.transform = `translate(${x}px, ${y}px) scale(${s})`
      }

      if (blob2Ref.current) {
        const x = Math.cos(frame * 0.016) * 80
        const y = Math.sin(frame * 0.02) * 60
        const s = 1 + Math.cos(frame * 0.014) * 0.3
        blob2Ref.current.style.transform = `translate(${x}px, ${y}px) scale(${s})`
      }

      if (blob3Ref.current) {
        const x = Math.sin(frame * 0.013) * 50
        const y = Math.cos(frame * 0.017) * 70
        const s = 1 + Math.sin(frame * 0.015) * 0.28
        blob3Ref.current.style.transform = `translate(${x}px, ${y}px) scale(${s})`
      }

      raf = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const dx = (e.clientX - cx) / cx
      const dy = (e.clientY - cy) / cy
      if (innerRef.current) {
        innerRef.current.style.transform = `rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg)`
      }
    }

    raf = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <section
      id="hero"
      className="hero-scene"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '8rem 2rem 4rem',
      }}
    >
      <div ref={blob1Ref} className="blob blob-1" />
      <div ref={blob2Ref} className="blob blob-2" />
      <div ref={blob3Ref} className="blob blob-3" />

      <div
        ref={innerRef}
        className="hero-inner"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
          transition: 'transform 0.08s ease-out',
        }}
      >
        <div className="hero-animate" style={{ animationDelay: '0.1s' }}>
          <div className="badge-status">
            <span className="badge-dot" />
            Tersedia untuk proyek baru
          </div>
        </div>

        <h1
          className="hero-name hero-animate"
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 5rem)',
            lineHeight: 1.1,
            animationDelay: '0.2s'
          }}
        >
          <span style={{
            display: 'block',
            color: 'var(--muted)',
            fontSize: '0.4em',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            — Portfolio
          </span>
          <span className="gradient-text">Martin Hatta</span>
          <br />
          <span style={{
            color: 'var(--text)',
            WebkitTextStroke: '1px rgba(240,240,255,0.3)',
            WebkitTextFillColor: 'transparent'
          }}>
            Rajasa
          </span>
        </h1>

        <p
          className="hero-role hero-animate"
          style={{ animationDelay: '0.35s' }}
        >
          Full Stack Developer & UI/UX Designer — saya merancang dan membangun
          pengalaman digital yang fungsional, estetis, dan berkesan.
        </p>

        <div
          className="cta-group hero-animate"
          style={{ animationDelay: '0.5s' }}
        >
          <a href="#karya" className="btn-primary">Lihat Karya ↓</a>
          <a href="#kontak" className="btn-secondary">Hubungi Saya</a>
        </div>

        <div
          className="scroll-hint hero-animate"
          style={{ animationDelay: '1s' }}
        >
          <span style={{
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            color: 'var(--muted)',
            textTransform: 'uppercase'
          }}>
            Scroll
          </span>
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  )
}