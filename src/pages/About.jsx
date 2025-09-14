import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuth } from '../features/auth/authSlice';
import { logoutApi } from '../auth/api/authApi';

export default function About() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutApi();
      dispatch(clearAuth());
      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div className="container">
      <h1>About Page</h1>

      {user ? (
        <p>Hello: {user.first_name || 'logged in user'}</p>
      ) : (
        <p>No user logged in</p>
      )}

      <div className="button-group">
        <button className="btn" onClick={handleLogout}>
          Logout
        </button>
        <Link className="btn" to="/">
          Go Home
        </Link>
      </div>
    </div>
  );
}
