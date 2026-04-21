import React, { ReactNode } from 'react'
import { AuthProvider } from '../context/AuthContext'
import './globals.css'
import Navbar from '../components/layout/Navbar'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 antialiased">
        <AuthProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto p-6">{children}</main>
        </AuthProvider>
      </body>
    </html>
  )
}