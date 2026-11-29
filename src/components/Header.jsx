export default function Header({ totalCount }) {
  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">TaskFlow</h1>
        <p className="app-subtitle">Simple Task &amp; Daily Planner</p>
      </div>
      <span className="task-count-badge">
        {totalCount} {totalCount === 1 ? 'Task' : 'Tasks'}
      </span>
    </header>
  );
}
