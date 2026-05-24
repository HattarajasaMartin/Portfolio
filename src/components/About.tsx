'use client'
import { useRef } from 'react'

const skillGroups = [
  {
    label: 'Frontend',
    color: 'pill-purple' as const,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'laravel','PHP',  'Three.js'],
  },
  {
    label: 'Backend',
    color: 'pill-teal' as const,
    skills: ['Node.js', 'javascript', 'RestAPI', 'PostgreSQL','neon', 'Redis','Prisma'],
  },
  {
    label: 'Design & Tools',
    color: 'pill-red' as const,
    skills: ['Postman', 'Railway', 'Git', 'Vercel','Vscode'],
  },
]

const stats = [
  { num: '1+', label: 'Tahun Pengalaman' },
  { num: '10+', label: 'Proyek Selesai' },
  // { num: '+', label: 'Klien Puas' },
  // { num: '5', label: 'Penghargaan' },
]

export default function About() {
  const cardRef = useRef<HTMLDivElement>(null)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = (x - cx) / cx
    const dy = (y - cy) / cy
    card.style.transform = `perspective(600px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`
  }

  const onMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return (
    <section
      id="tentang"
      style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <div className="about-grid">
        {/* Left */}
        <div>
          <div className="reveal">
            <div className="section-label">Tentang</div>
            <h2 className="section-title">Halo, Saya Martin 👋</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1.05rem' }}>
              Saya adalah seorang developer dan desainer yang bersemangat dalam menciptakan
              pengalaman digital yang tidak hanya berfungsi dengan baik, tetapi juga terasa
              hidup. Dengan pengalaman 1+ tahun di industri, saya telah membantu puluhan
              startup dan brand membangun produk digital mereka dari nol hingga peluncuran.
            </p>
          </div>

          {skillGroups.map((group, i) => (
            <div key={group.label} className="reveal" style={{ transitionDelay: `${i * 100}ms`, marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                {group.label}
              </div>
              <div className="skills-group">
                {group.skills.map(s => (
                  <span key={s} className={`skill-pill ${group.color}`}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right — Profile Card */}
        <div
          ref={cardRef}
          className="profile-card reveal"
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{ transition: 'transform 0.2s ease' }}
        >
          <div className="avatar">
            <img
              src="/images/martin-ai.png"
              alt="Martin Hattarajasa"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
            />
          </div>
          <div className="profile-name">Martin hattarajasa</div>
          <div className="profile-role">Full Stack Developer & Designer</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Berbasis di Jakarta, Indonesia — terbuka untuk remote & on-site collaboration worldwide.
          </p>
          <div className="stats-grid">
            {stats.map(s => (
              <div key={s.label} className="stat-item">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}