import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

const savedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user'))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser)

  const saveSession = ({ token, user }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  useEffect(() => {
    window.addEventListener('auth:expired', logout)
    if (localStorage.getItem('token')) {
      api.get('/me').then((res) => {
        localStorage.setItem('user', JSON.stringify(res.data))
        setUser(res.data)
      }).catch(() => {})
    }
    return () => window.removeEventListener('auth:expired', logout)
  }, [])

  const login = async (data) => saveSession((await api.post('/login', data)).data)
  const register = async (data) => saveSession((await api.post('/register', data)).data)

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
