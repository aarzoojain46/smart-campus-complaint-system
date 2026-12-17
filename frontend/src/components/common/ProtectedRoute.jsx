import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HOME_PATHS } from '../../utils/constants';
import { Spinner } from './Feedback';

// Convenience only: the backend enforces the real permissions
export default function ProtectedRoute({ role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <Navigate to={HOME_PATHS[user.role]} replace />;
  return <Outlet />;
}
