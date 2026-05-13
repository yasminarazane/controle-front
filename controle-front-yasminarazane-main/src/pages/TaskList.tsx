import { useState } from 'react';
import useTasks from '../hooks/useTasks';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function TaskList() {
  const { tasks, addTask, deleteTask, toggleTask } = useTasks();
  const [newTitle, setNewTitle] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        {sidebarOpen && <Sidebar tasks={tasks} onDelete={(id) => deleteTask(id)} />}
        <main style={{ flex: 1, padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <h1>Mes Tâches ({tasks.length})</h1>
            <button onClick={() => setSidebarOpen(p => !p)}
              style={{ padding: '4px 12px', cursor: 'pointer' }}>
              {sidebarOpen ? 'Masquer résumé' : 'Afficher résumé'}
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            <input
              placeholder="Nouvelle tâche..."
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
            />
            <button onClick={() => addTask(newTitle)}
              style={{ padding: '8px 16px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
              Ajouter
            </button>
          </div>

          {tasks.length === 0 && <p style={{ color: '#999' }}>Aucune tâche.</p>}

          <ul style={{ listStyle: 'none' }}>
            {tasks.map(task => (
              <li key={task.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px', marginBottom: 8, background: 'white',
                borderRadius: 8, border: '1px solid #eee',
              }}>
                <input type="checkbox" checked={task.done}
                  onChange={() => toggleTask(task)} />
                <span style={{
                  flex: 1,
                  textDecoration: task.done ? 'line-through' : 'none',
                  color: task.done ? '#999' : '#333',
                }}>
                  {task.title}
                </span>
                <span style={{
                  fontSize: 12, padding: '2px 8px', borderRadius: 4,
                  background: task.priority === 'haute' ? '#ffeef0' : task.priority === 'moyenne' ? '#fff3e0' : '#e8f5e9',
                  color: task.priority === 'haute' ? '#c62828' : task.priority === 'moyenne' ? '#e65100' : '#2e7d32',
                }}>
                  {task.priority}
                </span>
                <a href={`/tasks/${task.id}`} style={{ color: '#3498db', textDecoration: 'none' }}>
                  Détails
                </a>
                <button onClick={() => deleteTask(task.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}
