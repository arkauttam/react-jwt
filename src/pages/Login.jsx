import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { setCredentials } from '../features/auth/authSlice';
import { login } from '../auth/api/authApi';

export default function Login() {
  const [form, setForm] = useState({ login: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/about';

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      dispatch(setCredentials({ access: res.access, user: res.user || null }));
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          name="login"
          placeholder="Email or Mobile"
          value={form.login}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <button type="submit" className="btn">Login</button>
      </form>

      <div className="button-group" style={{ marginTop: 12 }}>
        <Link to="/">Back Home</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </div>
  );
}
