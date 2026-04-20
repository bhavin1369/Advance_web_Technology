import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ firstname: '', surname: '', email: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchStudents = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/students')
      if (!response.ok) {
        throw new Error('Failed to fetch students')
      }
      const data = await response.json()
      setStudents(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const onInputChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const resetForm = () => {
    setForm({ firstname: '', surname: '', email: '' })
    setEditingId(null)
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const endpoint = editingId ? `/api/students/${editingId}` : '/api/students'
    const method = editingId ? 'PUT' : 'POST'

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const message = await response.json()
        throw new Error(message.error || 'Operation failed')
      }

      resetForm()
      await fetchStudents()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const onEdit = (student) => {
    setForm({
      firstname: student.firstname,
      surname: student.surname,
      email: student.email,
    })
    setEditingId(student.id)
    setError('')
  }

  const onDelete = async (id) => {
    setError('')
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const message = await response.json()
        throw new Error(message.error || 'Delete failed')
      }

      if (editingId === id) {
        resetForm()
      }

      await fetchStudents()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="container">
      <h1>Student Database Management</h1>

      <form className="student-form" onSubmit={onSubmit}>
        <input
          type="text"
          name="firstname"
          placeholder="First name"
          value={form.firstname}
          onChange={onInputChange}
          required
        />
        <input
          type="text"
          name="surname"
          placeholder="Surname"
          value={form.surname}
          onChange={onInputChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Student email"
          value={form.email}
          onChange={onInputChange}
          required
        />
        <div className="form-actions">
          <button type="submit">{editingId ? 'Update Student' : 'Add Student'}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>firstname</th>
              <th>surname</th>
              <th>email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4">No students found. Add one above.</td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.firstname}</td>
                  <td>{student.surname}</td>
                  <td>{student.email}</td>
                  <td className="actions-cell">
                    <button type="button" onClick={() => onEdit(student)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => onDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App
