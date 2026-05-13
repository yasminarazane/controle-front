import { useState, useEffect } from 'react';
import api from '../api/axios';

export interface Task { id: string; title: string; done: boolean; priority: string; }

export default function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.error('Erreur chargement tâches:', err))
      .finally(() => setLoading(false));
  }, []);

  const addTask = async (title: string, priority: string = 'moyenne') => {
    if (!title.trim()) return;
    const { data } = await api.post('/tasks', {
      title,
      done: false,
      priority,
    });
    setTasks(prev => [...prev, data]);
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleTask = async (task: Task) => {
    const { data } = await api.put(`/tasks/${task.id}`, {
      ...task,
      done: !task.done,
    });
    setTasks(prev => prev.map(t => t.id === data.id ? data : t));
  };

  return { tasks, loading, addTask, deleteTask, toggleTask };
}
