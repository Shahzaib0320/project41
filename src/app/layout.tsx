// src/app/layout.tsx
import './globals.css'
import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Simple Website',
  description: 'Next.js 15 Site with Home, About, Contact',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-white shadow p-4 flex justify-between">
          <h1 className="text-xl font-bold">My Site</h1>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}
