function formatTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString();
}

export default function TaskList({ tasks, loading }) {
  if (loading) {
    return (
      <div className="card empty-state">
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="card empty-state">
        <p>No tasks yet. Add your first task!</p>
      </div>
    );
  }

  return (
    <section className="task-list">
      {tasks.map((task) => (
        <article key={task.id} className="card task-card">
          <div className="task-card-header">
            <h3 className="task-title">{task.title}</h3>
            <span className={`status-badge status-${(task.status || 'PENDING').toLowerCase()}`}>
              {task.status || 'PENDING'}
            </span>
          </div>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="task-meta">
            <span>Created: {formatTimestamp(task.created_at)}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
