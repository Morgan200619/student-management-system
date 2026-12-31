const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const imageUrl = (path) => path ? `${API.replace('/api','')}${path}` : '';
async function request(url, options = {}) {
  const response = await fetch(`${API}${url}`, options);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || 'Request failed.');
  return payload;
}
export const getStudents = (params = {}) => request(`/students?${new URLSearchParams(params)}`);
export const getStudent = (id) => request(`/students/${id}`);
export const saveStudent = (formData, id) => request(id ? `/students/${id}` : '/students', {
  method: id ? 'PUT' : 'POST', body: formData
});
export const deleteStudent = (id) => request(`/students/${id}`, { method: 'DELETE' });
