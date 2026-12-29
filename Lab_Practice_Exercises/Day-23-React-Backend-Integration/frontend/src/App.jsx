import { useCallback, useEffect, useState } from 'react';
import { createStudent, deleteStudent, fetchStudents, updateStudent } from './api/studentApi.js';

const EMPTY_FORM = {
  rollNumber: '',
  name: '',
  email: '',
  department: 'Computer Science',
  year: 1,
  gpa: 8.0,
};

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const loadStudents = useCallback(async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchStudents(query);
      setStudents(data);
    } catch (err) {
      setError(`Unable to reach Spring Boot API (http://localhost:8080/api/students). Start the backend first. Details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents('');
  }, [loadStudents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');
    const payload = {
      ...form,
      rollNumber: form.rollNumber.trim().toUpperCase(),
      name: form.name.trim(),
      email: form.email.trim(),
      year: Number(form.year),
      gpa: Number(form.gpa),
    };

    try {
      if (editingId !== null) {
        await updateStudent(editingId, payload);
        setStatusMsg(`Updated student #${editingId} successfully.`);
      } else {
        await createStudent(payload);
        setStatusMsg('Registered new student successfully.');
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadStudents(search);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Save operation failed.');
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({
      rollNumber: student.rollNumber,
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
      gpa: student.gpa,
    });
    setStatusMsg('');
    setError('');
  };

  const handleDelete = async (id) => {
    setError('');
    setStatusMsg('');
    try {
      await deleteStudent(id);
      setStatusMsg(`Deleted student #${id}.`);
      await loadStudents(search);
    } catch (err) {
      setError(err.message || 'Delete failed.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadStudents(search);
  };

  return (
    <>
      <header className="header">
        <h1>Student Management Mini-Project (React + Axios + Spring Boot)</h1>
        <p style={{ margin: '4px 0 0', opacity: 0.9 }}>Day 23 — Full CRUD, Search, Loading State & Error Handling</p>
      </header>

      <main className="container">
        {error && <div className="alert-error">{error}</div>}
        {statusMsg && <div className="alert-ok">{statusMsg}</div>}

        <section className="panel">
          <h2 style={{ marginTop: 0 }}>{editingId ? `Edit Student #${editingId}` : 'Register New Student'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Roll Number</label>
                <input required value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} placeholder="CS2024010" />
              </div>
              <div className="field">
                <label>Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Sneha Nair" />
              </div>
              <div className="field">
                <label>Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="sneha@university.edu" />
              </div>
              <div className="field">
                <label>Department</label>
                <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                  <option>Computer Science</option>
                  <option>Electronics</option>
                  <option>Information Technology</option>
                  <option>Mechanical</option>
                  <option>Data Science</option>
                </select>
              </div>
              <div className="field">
                <label>Year (1-4)</label>
                <input required type="number" min="1" max="4" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
              </div>
              <div className="field">
                <label>GPA (0-10)</label>
                <input required type="number" min="0" max="10" step="0.1" value={form.gpa} onChange={(e) => setForm({ ...form, gpa: e.target.value })} />
              </div>
            </div>
            <div className="actions">
              <button type="submit">{editingId ? 'Update Student' : 'Register Student'}</button>
              {editingId && (
                <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="toolbar">
            <h2 style={{ margin: 0 }}>Students ({students.length})</h2>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, roll, dept..." />
              <button type="submit">Search</button>
              <button type="button" className="secondary" onClick={() => { setSearch(''); loadStudents(''); }}>Reset</button>
            </form>
          </div>

          {loading ? (
            <p>Loading students from backend...</p>
          ) : students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr><th>ID</th><th>Roll No</th><th>Name</th><th>Email</th><th>Department</th><th>Year</th><th>GPA</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.rollNumber}</td>
                      <td>{s.name}</td>
                      <td>{s.email}</td>
                      <td>{s.department}</td>
                      <td>{s.year}</td>
                      <td>{s.gpa}</td>
                      <td style={{ display: 'flex', gap: 6 }}>
                        <button className="edit" onClick={() => handleEdit(s)}>Edit</button>
                        <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default App;
