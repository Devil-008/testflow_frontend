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