import { createContext, useContext, useEffect, useState } from 'react';
import { TOKEN_KEY } from '../services/api';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  // Restore the session after a page refresh
  useEffect(() => {
    window.addEventListener('session-expired', logout);
    if (localStorage.getItem(TOKEN_KEY)) {
      authService.getMe().then(setUser).catch(logout).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
    return () => window.removeEventListener('session-expired', logout);
  }, []);

  const saveSession = ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(user);
    return user;
  };

  const login = (form) => authService.login(form).then(saveSession);
  const register = (form) => authService.register(form).then(saveSession);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
