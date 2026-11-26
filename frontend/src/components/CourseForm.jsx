import { useState } from 'react'

const empty = { title: '', description: '', category: '', price: '' }

export default function CourseForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const data = { title: form.title.trim(), description: form.description.trim(), category: form.category.trim(), price: Number(form.price) }
    if (!data.title || !data.description || !data.category || form.price === '') return setError('Please fill in all fields.')
    if (Number.isNaN(data.price) || data.price < 0) return setError('Price must be 0 or more.')
    setError('')
    setSaving(true)
    const result = await onSubmit(data)
    setSaving(false)
    if (result === true) {
      if (!initial) setForm(empty)
    } else setError(result)
  }

  return (
    <form onSubmit={submit} className="card card-body shadow-sm mb-4" noValidate>
      <h5>{initial ? 'Edit course' : 'Add a new course'}</h5>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="row g-2">
        <div className="col-md-6"><input className="form-control" name="title" placeholder="Title" value={form.title} onChange={change} /></div>
        <div className="col-md-3"><input className="form-control" name="category" placeholder="Category" value={form.category} onChange={change} /></div>
        <div className="col-md-3"><input className="form-control" name="price" type="number" min="0" placeholder="Price ($)" value={form.price} onChange={change} /></div>
        <div className="col-12"><textarea className="form-control" name="description" rows="3" placeholder="Description" value={form.description} onChange={change} /></div>
      </div>
      <div className="mt-3 d-flex gap-2">
        <button className="btn btn-success" disabled={saving}>{saving ? 'Saving...' : initial ? 'Save changes' : 'Add course'}</button>
        {onCancel && <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
