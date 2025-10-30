import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PJE Quality Control',
  description: 'Manage Quality Control in Real-Time',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

