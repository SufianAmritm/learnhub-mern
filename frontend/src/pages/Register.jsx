import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { errorMessage } from '../services/api'

export default function Register() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'student' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.password) return setError('Please fill in all fields.')
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setError('Please enter a valid email.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    setError('')
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password, role: form.role })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <form className="card card-body shadow-sm p-4" onSubmit={submit} noValidate>
          <h2 className="mb-3">Create an account</h2>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <label className="form-label">Name</label>
          <input className="form-control mb-3" name="name" value={form.name} onChange={change} />
          <label className="form-label">Email</label>
          <input className="form-control mb-3" name="email" type="email" value={form.email} onChange={change} />
          <label className="form-label">Password</label>
          <input className="form-control mb-3" name="password" type="password" value={form.password} onChange={change} />
          <label className="form-label">Confirm password</label>
          <input className="form-control mb-3" name="confirm" type="password" value={form.confirm} onChange={change} />
          <label className="form-label">I want to</label>
          <select className="form-select mb-3" name="role" value={form.role} onChange={change}>
            <option value="student">Learn (Student)</option>
            <option value="instructor">Teach (Instructor)</option>
          </select>
          <button className="btn btn-primary w-100" disabled={loading}>{loading ? 'Creating account...' : 'Register'}</button>
          <p className="mt-3 mb-0 text-center">Already have an account? <Link to="/login">Log in</Link></p>
        </form>
      </div>
    </div>
  )
}
