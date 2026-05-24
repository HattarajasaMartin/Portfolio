import type { Metadata } from 'next'
import Astronaut from '@/components/Astronaut'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Martin Hatta Rajasa — Portfolio',
  description: 'Full Stack Developer & UI/UX Designer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>
        <Astronaut />
        {children}
      </body>
    </html>
  )
}