import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { createTask, fetchTasks } from './services/api.js';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          err?.message ||
          'Unable to connect to the TaskFlow backend.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreateTask = async (payload) => {
    setError('');
    try {
      await createTask(payload);
      await loadTasks();
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          err?.message ||
          'Failed to create task.'
      );
      throw err;
    }
  };

  return (
    <div className="app-shell">
      <Header totalCount={tasks.length} />
      <main className="main-content">
        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}
        <TaskForm onTaskCreated={handleCreateTask} />
        <TaskList tasks={tasks} loading={loading} />
      </main>
    </div>
  );
}
