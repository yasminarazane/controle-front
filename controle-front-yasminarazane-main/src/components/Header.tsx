import { useAuth } from '../features/auth/AuthContext';

export default function Header() {
  const { state, dispatch } = useAuth();

  return (
    <header style={{ background: '#e74c3c', color: 'white', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>TodoApp</h2>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {state.user && <span>{state.user.name}</span>}
        {state.user && (
          <button onClick={() => dispatch({ type: 'LOGOUT' })}
            style={{ background: 'none', border: '1px solid white', color: 'white', padding: '4px 12px', borderRadius: 4, cursor: 'pointer' }}>
            Déconnexion
          </button>
        )}
      </div>
    </header>
  );
}
