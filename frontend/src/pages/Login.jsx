import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { errorMessage } from '../services/api'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const submit = async (e) => {
    e.preventDefault()
    if (!form.email.trim() || !form.password) return setError('Please enter your email and password.')
    setLoading(true)
    setError('')
    try {
      await login({ email: form.email.trim(), password: form.password })
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <form className="card card-body shadow-sm p-4" onSubmit={submit} noValidate>
          <h2 className="mb-3">Log in</h2>
          {location.state?.from && !error && <div className="alert alert-info py-2">Please log in to continue.</div>}
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <label className="form-label">Email</label>
          <input className="form-control mb-3" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="form-label">Password</label>
          <input className="form-control mb-3" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn btn-primary w-100" disabled={loading}>{loading ? 'Logging in...' : 'Log in'}</button>
          <p className="mt-3 mb-0 text-center">No account? <Link to="/register">Register</Link></p>
        </form>
      </div>
    </div>
  )
}
