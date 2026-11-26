import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ roles, children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="alert alert-danger">
        <h4 className="alert-heading">Access denied</h4>
        <p className="mb-0">This page is only for {roles.join(' or ')} accounts. You are logged in as {user.role}.</p>
      </div>
    )
  }
  return children
}
