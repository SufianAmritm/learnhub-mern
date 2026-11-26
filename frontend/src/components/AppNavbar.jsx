import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AppNavbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const close = () => setOpen(false)

  const handleLogout = () => {
    logout()
    close()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={close}>LearnHub</Link>
        <button className="navbar-toggler" type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/" end onClick={close}>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/courses" onClick={close}>Courses</NavLink></li>
            {user && <li className="nav-item"><NavLink className="nav-link" to="/dashboard" onClick={close}>Dashboard</NavLink></li>}
          </ul>
          <ul className="navbar-nav align-items-md-center gap-2">
            {user ? (
              <>
                <li className="nav-item navbar-text text-light">{user.name} <span className="badge bg-info text-dark text-capitalize">{user.role}</span></li>
                <li className="nav-item"><button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><NavLink className="nav-link" to="/login" onClick={close}>Login</NavLink></li>
                <li className="nav-item"><NavLink className="btn btn-primary btn-sm" to="/register" onClick={close}>Register</NavLink></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
