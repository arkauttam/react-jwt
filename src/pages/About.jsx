import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import { logoutApi } from '../auth/api/authApi';

export default function About() {
  const refreshToken = useSelector((state) => state.auth.refreshToken);
  const accessToken = useSelector((state) => state.auth.accessToken);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    if (!refreshToken) {
      dispatch(logout());
      navigate('/');
      return;
    }
    try {
      if (refreshToken) await logoutApi(refreshToken);
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      navigate("/");
      dispatch(logout());

    }
  };



  return (
    <div className="container">
      <h1>About Page</h1>
      {user ? (
        <p>Hello: {user.first_name || "logged in user"}</p>
      ) : (
        <p>No user logged in</p>
      )}
      <div className="button-group">
        <button className="btn" onClick={handleLogout}>Logout</button>
        <Link className="btn" to="/">Go Home</Link>
      </div>
    </div>
  );
}
