'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { loginApi, signupApi, logoutApi, refreshTokenApi, SignupData } from '../api/auth'
import { ApiResponse } from '../api/types/api'

// Updated User interface
export interface User {
  id: string
  email: string
  firstname?: string
  lastname?: string
  phone?: string
  profileImageUrl?: string
  roles: string[]
  status: string
  verificationLevel?: string
  trustScore?: number
}

export interface AuthContextType {
  user: User | null
  permissions: string[]
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  logout: () => Promise<void>
  /**
   * Refresh the access token by calling the API and updating localStorage.
   * The component that calls this can decide how to display a status message.
   */
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [permissions, setPermissions] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // App load → refresh token
  useEffect(() => {
    const init = async () => {
      try {
        const res = await refreshTokenApi() // ApiResponse<{ jwt: string }>

        if (res.success && res.data) {
          setUser(null) // user info байхгүй учир null
          setPermissions([]) // permissions байхгүй учир хоосон массив
          localStorage.setItem('accessToken', res.data.jwt) // зөв хандалт
        } else {
          setUser(null)
          setPermissions([])
        }
      } catch {
        setUser(null)
        setPermissions([])
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  const login = async (username: string, password: string) => {
    const res = await loginApi(username, password)

    setUser(res.user)
    setPermissions(res.permissions)
    localStorage.setItem('accessToken', res.accessToken)
    localStorage.setItem('refreshToken', res.refreshToken)
  }

  const signup = async (data: SignupData) => {
    const res = await signupApi(data)

    setUser(res.user)
    setPermissions(res.permissions)
    localStorage.setItem('accessToken', res.accessToken)
    localStorage.setItem('refreshToken', res.refreshToken)
  }

  const logout = async () => {
    await logoutApi()
    setUser(null)
    setPermissions([])
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  const refresh = async () => {
    try {
      const res = await refreshTokenApi()
      if (res.success && res.data) {
        // overwrite the access token
        localStorage.setItem('accessToken', res.data.jwt)
      }
    } catch (err) {
      // if the token can't be refreshed we could choose to log the user out
      console.error('token refresh failed', err)
    }
  }

  return (
    <AuthContext.Provider value={{ user, permissions, loading, login, signup, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}