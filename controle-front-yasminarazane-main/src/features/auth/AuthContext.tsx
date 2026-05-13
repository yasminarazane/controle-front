import { createContext, useContext, useReducer, ReactNode } from 'react';
import { setAuthToken } from '../../api/axios';

interface User { id: string; email: string; name: string; }
interface AuthState { user: User | null; token: string | null; loading: boolean; error: string | null; }
type AuthAction = | { type: 'LOGIN_START' } | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } } | { type: 'LOGIN_FAILURE'; payload: string } | { type: 'LOGOUT' };
const initialState: AuthState = { user: null, token: null, loading: false, error: null };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START': return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS': 
      setAuthToken(action.payload.token);
      return { user: action.payload.user, token: action.payload.token, loading: false, error: null };
    case 'LOGIN_FAILURE': return { ...state, user: null, token: null, loading: false, error: action.payload };
    case 'LOGOUT':
      setAuthToken(null);
      return initialState;
    default: return state;
  }
}

const AuthContext = createContext<{ state: AuthState; dispatch: React.Dispatch<AuthAction> } | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
