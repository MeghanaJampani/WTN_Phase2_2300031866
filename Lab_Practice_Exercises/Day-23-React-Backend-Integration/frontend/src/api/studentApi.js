import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/students';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

export async function fetchStudents(query = '') {
  const params = query.trim() ? { q: query.trim() } : {};
  const { data } = await api.get('', { params });
  return data;
}

export async function createStudent(student) {
  const { data } = await api.post('', student);
  return data;
}

export async function updateStudent(id, student) {
  const { data } = await api.put(`/${id}`, student);
  return data;
}

export async function deleteStudent(id) {
  await api.delete(`/${id}`);
}
