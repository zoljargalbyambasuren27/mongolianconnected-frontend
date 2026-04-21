'use client'
import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { user, logout, refresh } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    await logout()
    setLoading(false)
    router.push('/login')
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await refresh()
    setRefreshing(false)
  }

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <div className="flex items-center space-x-6">
      <h1
        className="text-2xl font-bold text-blue-600 cursor-pointer"
        onClick={() => router.push('/')}
      >
        MongolianConnected
      </h1>
      <div className="hidden md:flex space-x-4">
        <button
          onClick={() => router.push('/')}
          className="text-gray-600 hover:text-blue-600"
        >
          Posts
        </button>
        <button
          onClick={() => router.push('/news')}
          className="text-gray-600 hover:text-blue-600"
        >
          News
        </button>
        <button
          onClick={() => router.push('/business')}
          className="text-gray-600 hover:text-blue-600"
        >
          Business
        </button>
        <button
          onClick={() => router.push('/events')}
          className="text-gray-600 hover:text-blue-600"
        >
          Events
        </button>
        <button
          onClick={() => router.push('/jobs')}
          className="text-gray-600 hover:text-blue-600"
        >
          Jobs
        </button>
      </div>
    </div>
    <div className="space-x-2">
        {user ? (
          <>
            <span className="text-gray-700">Hello, {user.email}</span>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="px-4 py-2 rounded bg-yellow-500 text-white disabled:opacity-50"
            >
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="px-4 py-2 rounded bg-red-500 text-white disabled:opacity-50"
            >
              {loading ? 'Logging out...' : 'Logout'}
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => router.push('/login')}
              className="px-4 py-2 rounded bg-blue-500 text-white"
            >
              Login
            </button>
            <button
              onClick={() => router.push('/login?mode=register')}
              className="px-4 py-2 rounded border border-blue-500 text-blue-500"
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  )
}