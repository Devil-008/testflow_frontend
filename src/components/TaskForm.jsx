import { useState } from 'react';

export default function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || title.length > 150) {
      setError('Title is required and must be under 150 characters.');
      return;
    }
    if (description.length > 1000) {
      setError('Description must be under 1000 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onTaskCreated({ title: title.trim(), description: description.trim() });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form card" onSubmit={handleSubmit}>
      <h2 className="section-title">Add New Task</h2>
      <div className="form-group">
        <label htmlFor="task-title">Title ({title.length}/150)</label>
        <input id="task-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={150} />
      </div>
      <div className="form-group">
        <label htmlFor="task-description">Description ({description.length}/1000)</label>
        <textarea id="task-description" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} />
      </div>
      {error && <div className="inline-error" style={{color: 'red', marginBottom: '10px'}}>{error}</div>}
      <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Adding...' : 'Add Task'}</button>
    </form>
  );
}