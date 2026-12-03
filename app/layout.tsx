import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tanya Panchal | Portfolio',
  description: 'Software Developer & B.Tech CSE Student',
  icons: { icon: '/TANYA.jpg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
