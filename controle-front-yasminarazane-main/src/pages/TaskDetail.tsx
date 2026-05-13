import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Header from '../components/Header';

interface Task { id: string; title: string; done: boolean; priority: string; }

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then(res => setTask(res.data))
      .catch(() => navigate('/tasks'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <p style={{ padding: '2rem' }}>Chargement...</p>;
  if (!task) return null;

  return (
    <div>
      <Header />
      <main style={{ padding: '2rem' }}>
        <h1>{task.title}</h1>
        <p>Priorité : <strong>{task.priority}</strong></p>
        <p>Statut : {task.done ? '✅ Terminée' : '⏳ En cours'}</p>
        <button onClick={() => navigate('/tasks')}
          style={{ marginTop: 16, padding: '8px 16px', cursor: 'pointer' }}>
          ← Retour
        </button>
      </main>
    </div>
  );
}
