import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import api from '../../api/axios';

export default function Login() {
  const navigate = useNavigate();
  const { dispatch } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch({ type: 'LOGIN_START' });
    try {
      const { data: users } = await api.get(`/users?email=${email}`);
      if (users.length === 0 || users[0].password !== password) {
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Identifiants incorrects' });
        return;
      }
      const { password: _, ...user } = users[0];
      const fakeToken = btoa(JSON.stringify({ userId: user.id }));
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: fakeToken } });
      navigate('/tasks', { replace: true });
    } catch {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur serveur' });
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 400, margin: '0 auto' }}>
      <h1 style={{ color: '#e74c3c' }}>TodoApp</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)} required
          style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
        <input type="password" placeholder="Mot de passe" value={password}
          onChange={e => setPassword(e.target.value)} required
          style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
        <button type="submit" style={{ padding: 10, background: '#e74c3c', color: 'white', border: 'none', borderRadius: 4 }}>
          Se connecter
        </button>
      </form>
    </div>
  );
}
