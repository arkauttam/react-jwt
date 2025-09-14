import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function RequireAuth() {
  const isAuthed = useSelector((s) => s.auth.isAuthenticated);
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
