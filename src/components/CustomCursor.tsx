'use client'
import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const trailPos = useRef({ x: 0, y: 0 })
  const mousePos = useRef({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 14}px, ${e.clientY - 14}px) rotate(-45deg)`
      }
    }

    let raf: number
    const animate = () => {
      trailPos.current.x += (mousePos.current.x - trailPos.current.x) * 0.08
      trailPos.current.y += (mousePos.current.y - trailPos.current.y) * 0.08
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailPos.current.x - 24}px, ${trailPos.current.y - 24}px)`
      }
      raf = requestAnimationFrame(animate)
    }

    const onMouseDown = () => setClicking(true)
    const onMouseUp = () => setClicking(false)
    const onEnter = () => document.body.classList.add('cursor-hover')
    const onLeave = () => document.body.classList.remove('cursor-hover')

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseenter', onEnter, { passive: true })
    document.addEventListener('mouseleave', onLeave, { passive: true })

    raf = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Roket SVG kursor utama */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '28px',
          height: '28px',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
          transform: 'rotate(-45deg)',
          filter: clicking
            ? 'drop-shadow(0 0 8px #4ecdc4) drop-shadow(0 0 16px #7b5ea7)'
            : 'drop-shadow(0 0 4px #4ecdc4)',
        }}
      >
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Body roket */}
          <path
            d="M14 2C14 2 20 8 20 16L14 22L8 16C8 8 14 2 14 2Z"
            fill="url(#rocketBody)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="0.5"
          />
          {/* Jendela roket */}
          <circle cx="14" cy="12" r="2.5" fill="url(#windowGrad)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" />
          {/* Sayap kiri */}
          <path d="M8 16L4 20L8 18Z" fill="url(#wingGrad)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          {/* Sayap kanan */}
          <path d="M20 16L24 20L20 18Z" fill="url(#wingGrad)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          {/* Api roket */}
          <path
            d="M12 22C12 22 11 25 14 26C17 25 16 22 16 22"
            fill="url(#fireGrad)"
            opacity="0.9"
          />
          <path
            d="M13 22C13 22 12.5 24 14 24.5C15.5 24 15 22 15 22"
            fill="#fff"
            opacity="0.6"
          />

          <defs>
            <linearGradient id="rocketBody" x1="14" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c4a8e8" />
              <stop offset="100%" stopColor="#7b5ea7" />
            </linearGradient>
            <radialGradient id="windowGrad" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#a8f0ec" />
              <stop offset="100%" stopColor="#4ecdc4" />
            </radialGradient>
            <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0%" stopColor="#9b7ec8" />
              <stop offset="100%" stopColor="#5a3e8a" />
            </linearGradient>
            <linearGradient id="fireGrad" x1="14" y1="22" x2="14" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="50%" stopColor="#ffa500" />
              <stop offset="100%" stopColor="#ffff00" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Trail lingkaran orbit */}
      <div
        ref={trailRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '48px',
          height: '48px',
          pointerEvents: 'none',
          zIndex: 9998,
          willChange: 'transform',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Orbit luar */}
          <circle
            cx="24" cy="24" r="22"
            stroke="url(#orbitGrad)"
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.5"
          />
          {/* Orbit dalam */}
          <circle
            cx="24" cy="24" r="14"
            stroke="rgba(78,205,196,0.25)"
            strokeWidth="0.5"
            strokeDasharray="3 8"
          />
          {/* Bintang kecil */}
          <circle cx="24" cy="2" r="1.5" fill="#4ecdc4" opacity="0.8" />
          <circle cx="46" cy="24" r="1" fill="#7b5ea7" opacity="0.6" />
          <circle cx="24" cy="46" r="1.5" fill="#4ecdc4" opacity="0.4" />
          <circle cx="2" cy="24" r="1" fill="#7b5ea7" opacity="0.6" />

          <defs>
            <linearGradient id="orbitGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7b5ea7" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#4ecdc4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#7b5ea7" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  )
}