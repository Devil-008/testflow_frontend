import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5001/api' });

export async function fetchTasks() {
  const response = await api.get('/tasks');
  return response.data.data;
}

export async function createTask(payload) {
  const response = await api.post('/tasks', payload);
  return response.data.data;
}

export async function updateTask(id, payload) {
  const response = await api.put(`/tasks/${id}`, payload);
  return response.data.data;
}

export async function toggleTaskStatus(id) {
  const response = await api.patch(`/tasks/${id}/toggle`);
  return response.data.data;
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`);
  return response.data.data;
}