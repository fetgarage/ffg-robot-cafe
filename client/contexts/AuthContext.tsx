'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'

interface User {
  id: string
  name: string
  email: string
  role: string
  language: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedToken = Cookies.get('token')
    if (savedToken) {
      setToken(savedToken)
      fetchUser(savedToken)
    } else {
      setLoading(false)
    }
  }, [])

  const fetchUser = async (authToken: string) => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` }
      })
      if (response.data.success) {
        setUser(response.data.user)
      }
    } catch (error) {
      Cookies.remove('token')
      setToken(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password })
    if (response.data.success) {
      const { token: newToken, user: newUser } = response.data
      setToken(newToken)
      setUser(newUser)
      Cookies.set('token', newToken, { expires: 7 })
    } else {
      throw new Error('Échec de la connexion')
    }
  }

  const register = async (name: string, email: string, password: string) => {
    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password
    })
    if (response.data.success) {
      const { token: newToken, user: newUser } = response.data
      setToken(newToken)
      setUser(newUser)
      Cookies.set('token', newToken, { expires: 7 })
    } else {
      throw new Error('Échec de l\'enregistrement')
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    Cookies.remove('token')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

