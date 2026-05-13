import { memo } from 'react';

interface Task { id: string; title: string; done: boolean; priority: string; }

interface SidebarProps {
  tasks: Task[];
  onDelete: (id: string) => void;
}

// BUG 7: Ce composant se re-rend inutilement quand le parent change de state
function Sidebar({ tasks, onDelete }: SidebarProps) {
  console.log('Sidebar re-render');

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <aside style={{ width: 250, background: '#fff', padding: '1rem', borderRight: '1px solid #ddd' }}>
      <h3>Résumé</h3>
      <p>Total : {tasks.length}</p>
      <p>Terminées : {doneCount}</p>
      <p>En cours : {tasks.length - doneCount}</p>
    </aside>
  );
}

export default memo(Sidebar);
