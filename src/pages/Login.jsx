import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setCredentials } from "../features/auth/authSlice";
import { login } from "../auth/api/authApi";
import { store } from "../store/auth/auth";

export default function Login() {
  const [form, setForm] = useState({ login: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  console.log(store.getState().auth);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);

      const payload = {
        user: res.user || res.profile,
        access: res.access || res.accessToken,
        refresh: res.refresh || res.refreshToken,
      };

      dispatch(setCredentials(payload));
      navigate("/about");
    } catch (err) {
      console.error(err);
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
      <div className="button-group">
        <Link to="/signup">Signup</Link>
      </div>
    </div>

  );
}
