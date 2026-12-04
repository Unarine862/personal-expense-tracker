import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// If the user is logged in, Outlet renders the protected child page.
// Otherwise, Navigate redirects to /login.
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
