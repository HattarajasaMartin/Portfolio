'use client'
import { useEffect, useRef, useState } from 'react'

export default function CuteAlien() {
  const bubbleRef = useRef(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [visible, setVisible] = useState(false)
  const [text, setText] = useState('')
  const lastIdxRef = useRef(-1)

  const dialogs = [
    "Selamat datang di portofolio Martin! preketek 👽",
    "Halo! Kamu sudah lihat karya Martin belum? preketek",
    "Selamat datang! Martin sudah nunggu kamu! preketek 🛸",
    "Martin butuh pekerjaan... preketek 😭",
    "Tolong hire Martin ya, dia baik banget! preketek 😔💔",
    "Martin lagi nganggur nih, kasihan..preketek. 😭💔",
    "Psst! Martin open to work lho! preetek 🙏",
    "Martin butuh kerjaan, tolong dong! 😔",
    "preketek preketek ketek korek preketek ketek🚀",
    "Martin skillnya keren, butuh pekerjaan aja! preketek 😭",
    "Sudah lihat CV Martin? Dia butuh kerja! preketek 💔",
    "S.O.S! Martin perlu di-hire segera! preketek 😭🛸",
    "Portofolio Martin keren kan? Hire dia dong! preketek 😔",
    "Martin nunggu email dari HRD nih...preketek 😭",
    "Kamu HRD? Martin mau banget kerja di sana! preketek 🙏",
  ]

  const showBubble = () => {
    let idx
    do { idx = Math.floor(Math.random() * dialogs.length) } while (idx === lastIdxRef.current)
    lastIdxRef.current = idx
    setText(dialogs[idx])
    setVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), 4000)
  }

  useEffect(() => {
    const t1 = setTimeout(showBubble, 1200)
    const interval = setInterval(showBubble, 6000)
    return () => {
      clearTimeout(t1)
      clearInterval(interval)
      clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div
      className="alien-wrapper"
      style={{
        position: 'fixed',
        bottom: '6rem',
        right: '3rem',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        pointerEvents: 'none',
      }}
    >
      {/* Speech Bubble */}
      <div
        style={{
          marginBottom: '10px',
          marginRight: '20px',
          background: '#1a0a3a',
          border: '1.5px solid #c080ff',
          borderRadius: '16px',
          padding: '10px 14px',
          maxWidth: '200px',
          minWidth: '100px',
          position: 'relative',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(8px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          pointerEvents: 'none',
        }}
      >
        <p style={{
          margin: 0,
          color: '#e8c0ff',
          fontSize: '13px',
          lineHeight: '1.5',
          fontFamily: 'sans-serif',
          textAlign: 'center',
        }}>
          {text}
        </p>
        <div style={{
          position: 'absolute',
          bottom: '-10px',
          right: '36px',
          width: 0,
          height: 0,
          borderLeft: '8px solid transparent',
          borderRight: '4px solid transparent',
          borderTop: '10px solid #c080ff',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-8px',
          right: '37px',
          width: 0,
          height: 0,
          borderLeft: '7px solid transparent',
          borderRight: '3px solid transparent',
          borderTop: '9px solid #1a0a3a',
          zIndex: 1,
        }} />
      </div>

      {/* Alien SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 280"
        width="220"
        height="280"
        style={{
          willChange: 'transform',
          filter: 'drop-shadow(0 0 18px rgba(180,120,255,0.35))',
          cursor: 'pointer',
          pointerEvents: 'all',
        }}
        onClick={showBubble}
      >
        <defs>
          <radialGradient id="bodyG" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#e8b4ff"/>
            <stop offset="55%" stopColor="#c070ff"/>
            <stop offset="100%" stopColor="#7020c0"/>
          </radialGradient>
          <radialGradient id="bellyG" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#f8e0ff"/>
            <stop offset="100%" stopColor="#d8a0ff"/>
          </radialGradient>
          <radialGradient id="eyeG" cx="30%" cy="25%" r="65%">
            <stop offset="0%" stopColor="#80ffee"/>
            <stop offset="55%" stopColor="#00c8a8"/>
            <stop offset="100%" stopColor="#006050"/>
          </radialGradient>
          <radialGradient id="cheekG" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ff90c0" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#ff5090" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="camBodyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#555"/>
            <stop offset="100%" stopColor="#222"/>
          </linearGradient>
          <radialGradient id="lensG" cx="35%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#88ccff"/>
            <stop offset="50%" stopColor="#2266cc"/>
            <stop offset="100%" stopColor="#001133"/>
          </radialGradient>
        </defs>

        <style>{`
          @keyframes float {
            0%,100%{transform:translateY(0) rotate(-2deg)}
            50%{transform:translateY(-18px) rotate(2deg)}
          }
          @keyframes blink {
            0%,90%,100%{transform:scaleY(1)}
            95%{transform:scaleY(0.08)}
          }
          @keyframes wiggleL {
            0%,100%{transform:rotate(-18deg)}
            50%{transform:rotate(-30deg)}
          }
          @keyframes wiggleR {
            0%,100%{transform:rotate(18deg)}
            50%{transform:rotate(30deg)}
          }
          @keyframes tentacleL {
            0%,100%{transform:rotate(10deg)}
            50%{transform:rotate(25deg)}
          }
          @keyframes tentacleR {
            0%,100%{transform:rotate(-10deg)}
            50%{transform:rotate(-25deg)}
          }
          @keyframes sparkle {
            0%,100%{opacity:0;transform:scale(0.5)}
            50%{opacity:1;transform:scale(1)}
          }
          @keyframes camWiggle {
            0%,100%{transform:rotate(-8deg)}
            50%{transform:rotate(8deg)}
          }
          @keyframes ledBlink {
            0%,100%{opacity:1}
            50%{opacity:0.2}
          }
          .alien-group { animation: float 3.5s ease-in-out infinite; transform-origin: 100px 150px; }
          .ant-l { animation: wiggleL 2s ease-in-out infinite; transform-origin: 88px 62px; }
          .ant-r { animation: wiggleR 2.2s ease-in-out infinite; transform-origin: 112px 62px; }
          .eye-l { animation: blink 4s ease-in-out infinite; transform-origin: 82px 128px; }
          .eye-r { animation: blink 4s ease-in-out 0.3s infinite; transform-origin: 118px 128px; }
          .arm-l { animation: tentacleL 2.5s ease-in-out infinite; transform-origin: 68px 162px; }
          .arm-r { animation: tentacleR 2.7s ease-in-out infinite; transform-origin: 132px 162px; }
          .sp1 { animation: sparkle 2s ease-in-out 0.2s infinite; transform-origin: 40px 90px; }
          .sp2 { animation: sparkle 2.3s ease-in-out 0.8s infinite; transform-origin: 160px 110px; }
          .sp3 { animation: sparkle 1.8s ease-in-out 1.4s infinite; transform-origin: 155px 70px; }
          .cam-group { animation: camWiggle 3s ease-in-out infinite; transform-origin: 154px 182px; }
          .led { animation: ledBlink 1.2s ease-in-out infinite; }
        `}</style>

        <g className="sp1">
          <path d="M40 86 L40 94 M36 90 L44 90 M37 87 L43 93 M43 87 L37 93" stroke="#ffdd44" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </g>
        <g className="sp2">
          <path d="M160 106 L160 114 M156 110 L164 110 M157 107 L163 113 M163 107 L157 113" stroke="#b0f0ff" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </g>
        <g className="sp3">
          <path d="M155 66 L155 72 M152 69 L158 69 M152.8 66.8 L157.2 71.2 M157.2 66.8 L152.8 71.2" stroke="#ff99ee" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
        </g>

        <g className="alien-group">
          <g className="ant-l">
            <line x1="88" y1="62" x2="76" y2="38" stroke="#c070ff" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="75" cy="34" r="6" fill="#ffdd44" stroke="#ffaa00" strokeWidth="1.2"/>
            <circle cx="75" cy="34" r="3" fill="#fff8b0"/>
          </g>
          <g className="ant-r">
            <line x1="112" y1="62" x2="124" y2="38" stroke="#c070ff" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="125" cy="34" r="6" fill="#80ffee" stroke="#00a88a" strokeWidth="1.2"/>
            <circle cx="125" cy="34" r="3" fill="#e0fff8"/>
          </g>

          <ellipse cx="66" cy="110" rx="10" ry="14" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          <ellipse cx="134" cy="110" rx="10" ry="14" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          <ellipse cx="100" cy="108" rx="44" ry="48" fill="url(#bodyG)" stroke="#8020c0" strokeWidth="1.2"/>
          <circle cx="72" cy="126" r="12" fill="url(#cheekG)"/>
          <circle cx="128" cy="126" r="12" fill="url(#cheekG)"/>
          <ellipse cx="100" cy="170" rx="28" ry="22" fill="url(#bodyG)" stroke="#8020c0" strokeWidth="1.2"/>
          <ellipse cx="100" cy="168" rx="18" ry="14" fill="url(#bellyG)" stroke="#d090ff" strokeWidth="0.7"/>
          <path d="M100 160 L102 165 L107 165 L103 168 L105 173 L100 170 L95 173 L97 168 L93 165 L98 165 Z" fill="#ffdd44" opacity="0.85"/>

          <g className="eye-l">
            <ellipse cx="82" cy="106" rx="14" ry="16" fill="url(#eyeG)" stroke="#004838" strokeWidth="1"/>
            <ellipse cx="82" cy="106" rx="8" ry="10" fill="#002820"/>
            <circle cx="79" cy="102" r="3.5" fill="white" opacity="0.85"/>
            <circle cx="87" cy="109" r="1.8" fill="white" opacity="0.5"/>
          </g>
          <g className="eye-r">
            <ellipse cx="118" cy="106" rx="14" ry="16" fill="url(#eyeG)" stroke="#004838" strokeWidth="1"/>
            <ellipse cx="118" cy="106" rx="8" ry="10" fill="#002820"/>
            <circle cx="115" cy="102" r="3.5" fill="white" opacity="0.85"/>
            <circle cx="123" cy="109" r="1.8" fill="white" opacity="0.5"/>
          </g>

          <path d="M90 128 Q100 138 110 128" fill="none" stroke="#7020b0" strokeWidth="2.2" strokeLinecap="round"/>
          <ellipse cx="100" cy="134" rx="5" ry="3.5" fill="#ff70a0"/>

          <g className="arm-l">
            <path d="M74 155 Q50 165 46 182" fill="none" stroke="#b050e8" strokeWidth="8" strokeLinecap="round"/>
            <circle cx="42" cy="178" r="5.5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
            <circle cx="50" cy="186" r="5.5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
            <circle cx="40" cy="187" r="5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
          </g>

          <g className="arm-r">
            <path d="M126 155 Q150 165 154 182" fill="none" stroke="#b050e8" strokeWidth="8" strokeLinecap="round"/>
            <circle cx="158" cy="178" r="5.5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
            <circle cx="150" cy="186" r="5.5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
            <circle cx="160" cy="187" r="5" fill="#d080ff" stroke="#8020b0" strokeWidth="0.8"/>
            <g className="cam-group">
              <rect x="140" y="172" width="28" height="20" rx="3" ry="3" fill="url(#camBodyG)" stroke="#666" strokeWidth="0.8"/>
              <rect x="147" y="168" width="10" height="5" rx="2" ry="2" fill="#444" stroke="#666" strokeWidth="0.6"/>
              <circle cx="154" cy="182" r="7" fill="#333" stroke="#555" strokeWidth="0.8"/>
              <circle cx="154" cy="182" r="5" fill="url(#lensG)"/>
              <circle cx="154" cy="182" r="3" fill="#001133" opacity="0.8"/>
              <circle cx="152" cy="180" r="1.2" fill="white" opacity="0.6"/>
              <circle cx="154" cy="182" r="6.5" fill="none" stroke="#888" strokeWidth="0.5"/>
              <circle className="led" cx="163" cy="174" r="1.5" fill="#ff3333"/>
              <rect x="141" y="174" width="5" height="3" rx="1" fill="#ffeeaa" stroke="#ccaa00" strokeWidth="0.4"/>
              <circle cx="165" cy="178" r="2" fill="#888" stroke="#555" strokeWidth="0.4"/>
            </g>
          </g>

          <ellipse cx="88" cy="188" rx="12" ry="8" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          <ellipse cx="84" cy="194" rx="10" ry="6" fill="#9030c8" stroke="#6010a0" strokeWidth="0.8"/>
          <ellipse cx="112" cy="188" rx="12" ry="8" fill="#b050e8" stroke="#8020b0" strokeWidth="0.8"/>
          <ellipse cx="116" cy="194" rx="10" ry="6" fill="#9030c8" stroke="#6010a0" strokeWidth="0.8"/>

          <circle cx="55" cy="88" r="2.5" fill="#ffdd44" opacity="0.7"/>
          <circle cx="148" cy="92" r="2" fill="#80ffee" opacity="0.7"/>
          <circle cx="62" cy="145" r="1.8" fill="#ff99ee" opacity="0.6"/>
        </g>
      </svg>
    </div>
  )
}