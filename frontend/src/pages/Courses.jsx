import { useEffect, useState } from 'react'
import api, { errorMessage } from '../services/api'
import CourseCard from '../components/CourseCard'
import Loader from '../components/Loader'
import ErrorBox from '../components/ErrorBox'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async (term = search) => {
    setLoading(true)
    setError('')
    try {
      setCourses((await api.get('/courses', { params: term.trim() ? { search: term.trim() } : {} })).data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load('')
  }, [])

  const submit = (e) => {
    e.preventDefault()
    load()
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <h1 className="mb-0">All courses</h1>
        <form className="d-flex gap-2" onSubmit={submit} role="search">
          <input className="form-control" placeholder="Search courses" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn btn-primary">Search</button>
        </form>
      </div>
      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorBox message={error} onRetry={() => load()} />
      ) : courses.length === 0 ? (
        <p className="text-muted">No courses found.</p>
      ) : (
        <div className="row g-4">
          {courses.map((c) => <div className="col-sm-6 col-lg-4" key={c._id}><CourseCard course={c} /></div>)}
        </div>
      )}
    </>
  )
}
