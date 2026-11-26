import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { errorMessage } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Loader from '../components/Loader'
import ErrorBox from '../components/ErrorBox'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(null)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [s, u] = await Promise.all([api.get('/admin/stats'), api.get('/admin/users')])
      setStats(s.data)
      setUsers(u.data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const refreshStats = () => api.get('/admin/stats').then((res) => setStats(res.data)).catch(() => {})

  const changeRole = async (id, role) => {
    setNotice(null)
    try {
      const res = await api.put(`/admin/users/${id}/role`, { role })
      setUsers(users.map((u) => (u._id === id ? res.data : u)))
      setNotice({ type: 'success', text: 'Role updated.' })
      refreshStats()
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    }
  }

  const remove = async (target) => {
    if (!window.confirm(`Delete ${target.name}? Their courses and enrollments will also be deleted.`)) return
    setNotice(null)
    try {
      await api.delete(`/admin/users/${target._id}`)
      setUsers(users.filter((u) => u._id !== target._id))
      setNotice({ type: 'success', text: 'User deleted.' })
      refreshStats()
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    }
  }

  if (loading) return <Loader />
  if (error) return <ErrorBox message={error} onRetry={load} />

  const cards = [
    ['Students', stats.students, 'primary'],
    ['Instructors', stats.instructors, 'success'],
    ['Admins', stats.admins, 'dark'],
    ['Courses', stats.courses, 'warning'],
    ['Enrollments', stats.enrollments, 'info'],
  ]

  return (
    <>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <h1 className="mb-0">Admin dashboard</h1>
        <Link to="/dashboard/instructor" className="btn btn-primary">Manage courses</Link>
      </div>

      <div className="row g-3 mb-4">
        {cards.map(([label, value, color]) => (
          <div className="col-6 col-md" key={label}>
            <div className={`card text-bg-${color} shadow-sm`}>
              <div className="card-body">
                <div className="small">{label}</div>
                <div className="fs-2 fw-bold">{value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3>Users</h3>
      {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}</div>}
      <div className="table-responsive">
        <table className="table bg-white shadow-sm align-middle">
          <thead className="table-light">
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th></th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td className="text-nowrap">{u.name}</td>
                <td className="text-nowrap">{u.email}</td>
                <td>
                  <select className="form-select form-select-sm" style={{ minWidth: 120 }} value={u.role} disabled={u._id === user._id} onChange={(e) => changeRole(u._id, e.target.value)}>
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="text-nowrap">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>{u._id !== user._id && <button className="btn btn-sm btn-outline-danger" onClick={() => remove(u)}>Delete</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
