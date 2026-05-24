'use client'
import React, { useEffect, useRef, useState } from 'react'

const projects = [
  {
    emoji: '✈️',
    gradient: 'linear-gradient(135deg, #1a2a4a, #0d3a2d)',
    tag: 'Travel App',
    title: 'TravelKu',
    desc: 'Aplikasi travel modern untuk merencanakan perjalanan, mencari destinasi memakai Ai, dan fitur total budget perjalan.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    href: 'https://travelku-3ndiog60z-martin-hattarajasa-s-projects.vercel.app/login',
    hasAlien: true,
    image: '/images/travelku-preview.webp',
  },
  {
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #2d1b4e, #1a3a4a)',
    tag: 'E-Commerce',
    title: 'FigureShop',
    desc: 'Platform e-commerce modern untuk jual beli action figure dan kolektibel. Dilengkapi payment gateway Midtrans dan manajemen pesanan real-time.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Midtrans'],
    href: 'https://figure-shop-one.vercel.app/login',
    image: '/images/figureshop-preview.webp',
  },
  {
    emoji: '💬',
    gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    tag: 'Social Media',
    title: 'Rumpi',
    desc: 'Aplikasi social media mirip Threads untuk berbagi cerita, mengikuti pengguna, dan berdiskusi secara real-time.',
    tech: ['React', 'TypeScript', 'Express', 'PostgreSQL'],
    href: 'https://rumpi-ten.vercel.app/login',
    image: '/images/rumpi-preview.webp',
  },
  {
    emoji: '💳',
    gradient: 'linear-gradient(135deg, #0d2a1a, #1a2a0d)',
    tag: 'Digital Card',
    title: 'Instacard',
    desc: 'Platform pembuatan kartu digital modern untuk berbagi profil, kontak, dan portofolio secara instan.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    href: 'https://instacard-fe.vercel.app/dashboard',
    image: '/images/instacard-preview.webp',
  },
  {
    emoji: '🏠',
    gradient: 'linear-gradient(135deg, #2a1a1a, #2a2010)',
    tag: 'Blom ada duit buat deploy',
    title: 'Coming Soon',
    desc: 'Proyek baru sedang dalam pengerjaan. Stay tuned!',
    tech: [],
    href: '',
    image: '',
  },
  {
    emoji: '🎮',
    gradient: 'linear-gradient(135deg, #1a2a0d, #2a1a2a)',
    tag: 'Booking App',
    title: 'BookCar',
    desc: 'Aplikasi booking mobil online dengan fitur manajemen kendaraan, reservasi real-time, dan notifikasi WhatsApp.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind'],
    href: 'https://bookcars.my.id/',
    image: '/images/bookcars-preview.webp',
},
]

function ChibiAlien() {
  const [blink, setBlink] = useState(false)
  const [talking, setTalking] = useState(false)
  const [showBubble, setShowBubble] = useState(false)
  const [bubbleText, setBubbleText] = useState('')

  const dialogs = [
    'Psst! Klik card ini! 👆',
    'Hii! Aku alien penjaga! 👽',
    'TravelKu keren lho! ✈️',
    'Hii! Nama ku Chibii ! 👽',
    'Martin bikin ini sendiri! 🤩',
    'Jangan lupa hire Martin! 🙏',
    'Hii! Aku alien penjaga! 👽',
  ]

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 150)
    }, 3000)

    const talkInterval = setInterval(() => {
      const idx = Math.floor(Math.random() * dialogs.length)
      setBubbleText(dialogs[idx])
      setShowBubble(true)
      setTalking(true)
      setTimeout(() => {
        setShowBubble(false)
        setTalking(false)
      }, 3000)
    }, 5000)

    setTimeout(() => {
      setBubbleText(dialogs[0])
      setShowBubble(true)
      setTalking(true)
      setTimeout(() => {
        setShowBubble(false)
        setTalking(false)
      }, 3000)
    }, 1000)

    return () => {
      clearInterval(blinkInterval)
      clearInterval(talkInterval)
    }
  }, [])

  return (
    <div style={{
      position: 'absolute',
      bottom: '-30px',
      right: '-18px',
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute',
        bottom: '90px',
        right: '10px',
        background: '#1a0a3a',
        border: '1.5px solid #c080ff',
        borderRadius: '12px',
        padding: '6px 10px',
        whiteSpace: 'nowrap',
        opacity: showBubble ? 1 : 0,
        transform: showBubble ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(6px)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
      }}>
        <p style={{ margin: 0, color: '#e8c0ff', fontSize: '11px', fontFamily: 'sans-serif' }}>
          {bubbleText}
        </p>
        <div style={{
          position: 'absolute',
          bottom: '-8px',
          right: '20px',
          width: 0, height: 0,
          borderLeft: '6px solid transparent',
          borderRight: '4px solid transparent',
          borderTop: '8px solid #c080ff',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-6px',
          right: '21px',
          width: 0, height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '3px solid transparent',
          borderTop: '7px solid #1a0a3a',
          zIndex: 1,
        }} />
      </div>

      <svg viewBox="0 0 80 90" width="80" height="90" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cBodyG" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#e8b4ff"/>
            <stop offset="100%" stopColor="#9030d0"/>
          </radialGradient>
          <radialGradient id="cEyeG" cx="30%" cy="25%" r="65%">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#d0f0ff"/>
          </radialGradient>
        </defs>
        <style>{`
          @keyframes cFloat { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-6px)} }
          @keyframes cWiggleL { 0%,100%{transform:rotate(-15deg)} 50%{transform:rotate(-25deg)} }
          @keyframes cWiggleR { 0%,100%{transform:rotate(15deg)} 50%{transform:rotate(25deg)} }
          @keyframes cHandWave { 0%,100%{transform:rotate(-10deg)} 50%{transform:rotate(20deg)} }
          .c-body { animation: cFloat 2.5s ease-in-out infinite; }
          .c-ant-l { animation: cWiggleL 1.8s ease-in-out infinite; transform-origin: 32px 22px; }
          .c-ant-r { animation: cWiggleR 2s ease-in-out infinite; transform-origin: 48px 22px; }
          .c-hand-r { animation: cHandWave 1.5s ease-in-out infinite; transform-origin: 62px 58px; }
        `}</style>
        <g className="c-body">
          <g className="c-ant-l">
            <line x1="32" y1="22" x2="26" y2="10" stroke="#c070ff" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="25" cy="8" r="3.5" fill="#ffdd44" stroke="#ffaa00" strokeWidth="0.8"/>
          </g>
          <g className="c-ant-r">
            <line x1="48" y1="22" x2="54" y2="10" stroke="#c070ff" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="55" cy="8" r="3.5" fill="#80ffee" stroke="#00a88a" strokeWidth="0.8"/>
          </g>
          <ellipse cx="40" cy="45" rx="26" ry="28" fill="url(#cBodyG)" stroke="#8020c0" strokeWidth="1"/>
          <ellipse cx="40" cy="50" rx="14" ry="12" fill="#f0d0ff" stroke="#d090ff" strokeWidth="0.5" opacity="0.6"/>
          <ellipse cx="31" cy="40" rx="9" ry="11" fill="url(#cEyeG)" stroke="#8020c0" strokeWidth="0.8"/>
          <ellipse cx="31" cy="40" rx={blink ? 9 : 5} ry={blink ? 1 : 7} fill="#1a0050"/>
          <circle cx="29" cy="37" r="2" fill="white" opacity="0.9"/>
          <circle cx="34" cy="43" r="1" fill="white" opacity="0.5"/>
          <ellipse cx="49" cy="40" rx="9" ry="11" fill="url(#cEyeG)" stroke="#8020c0" strokeWidth="0.8"/>
          <ellipse cx="49" cy="40" rx={blink ? 9 : 5} ry={blink ? 1 : 7} fill="#1a0050"/>
          <circle cx="47" cy="37" r="2" fill="white" opacity="0.9"/>
          <circle cx="52" cy="43" r="1" fill="white" opacity="0.5"/>
          <ellipse cx="22" cy="50" rx="5" ry="3" fill="#ff90c0" opacity="0.4"/>
          <ellipse cx="58" cy="50" rx="5" ry="3" fill="#ff90c0" opacity="0.4"/>
          <path
            d={talking ? "M34 56 Q40 62 46 56" : "M34 55 Q40 60 46 55"}
            fill="none" stroke="#7020b0" strokeWidth="1.8" strokeLinecap="round"
          />
          <ellipse cx="16" cy="55" rx="7" ry="5" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          <g className="c-hand-r">
            <ellipse cx="64" cy="55" rx="7" ry="5" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          </g>
          <ellipse cx="32" cy="71" rx="8" ry="5" fill="#9030c8" stroke="#6010a0" strokeWidth="0.8"/>
          <ellipse cx="48" cy="71" rx="8" ry="5" fill="#9030c8" stroke="#6010a0" strokeWidth="0.8"/>
          <circle cx="15" cy="38" r="1.5" fill="#ffdd44" opacity="0.7"/>
          <circle cx="65" cy="32" r="1.2" fill="#80ffee" opacity="0.7"/>
        </g>
      </svg>
    </div>
  )
}

export default function Projects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = e.currentTarget
    const shine = card.querySelector<HTMLDivElement>('.card-shine')
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const dx = (x - rect.width / 2) / (rect.width / 2)
    const dy = (y - rect.height / 2) / (rect.height / 2)
    card.style.transform = `perspective(800px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) translateZ(10px)`
    if (shine) {
      shine.style.setProperty('--mx', `${(x / rect.width) * 100}%`)
      shine.style.setProperty('--my', `${(y / rect.height) * 100}%`)
    }
  }

  function onLeave(e: React.MouseEvent<HTMLDivElement>) {
    e.currentTarget.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)'
  }

  return (
    <section
      id="karya"
      style={{
        padding: '6rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="reveal" style={{ marginBottom: '3rem' }}>
        <div className="section-label">Portofolio</div>
        <h2 className="section-title">Karya Pilihan</h2>
        <p style={{ color: 'var(--muted)', maxWidth: '480px', lineHeight: 1.7 }}>
          Koleksi proyek terbaik yang menampilkan keahlian teknis dan sensibilitas desain saya.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => {
          const soon = p.href === '#'
          return (
            <div
              key={i}
              style={{ cursor: soon ? 'not-allowed' : 'pointer', position: 'relative' }}
              onClick={() => {
                if (!soon) window.open(p.href, '_blank')
              }}
            >
              {p.hasAlien && <ChibiAlien />}
              <div
                className="project-card reveal"
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  transition: 'transform 0.2s ease, border-color 0.3s',
                  opacity: soon ? 0.5 : 1,
                }}
              >
                <div
                  className="card-visual"
                  style={{
                    background: p.gradient,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top',
                        opacity: 0.9,
                      }}
                    />
                  ) : (
                    <span>{p.emoji}</span>
                  )}
                  <div className="card-shine" />
                </div>
                <div className="card-body">
                  <div className="card-tag">{p.tag}</div>
                  <div className="card-title">{p.title}</div>
                  <div className="card-desc">{p.desc}</div>
                  {p.tech.length > 0 && (
                    <div className="tech-stack">
                      {p.tech.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  )}
                  {!soon && <span className="card-arrow">→</span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}