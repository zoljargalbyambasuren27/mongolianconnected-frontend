'use client'
import { ReactNode } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: string
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, permissions, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) router.push('/login')
      else if (requiredRole && !permissions.includes(requiredRole)) router.push('/')
    }
  }, [user, loading, permissions, router, requiredRole])

  if (loading || !user) return <div>Loading...</div>

  return <>{children}</>
}