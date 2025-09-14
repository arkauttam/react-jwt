import { Routes, Route, Link } from 'react-router-dom';
import useBootstrapAuth from './hooks/useBootstrapAuth';
import RequireAuth from './routes/RequireAuth';
import Login from './pages/Login';
import Home from './pages/Home';
import About from './pages/About';
import Signup from './pages/Signup';




export default function App() {
  useBootstrapAuth();

  return (
    <div>
      <nav>
        <ul className='button-group'>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route element={<RequireAuth />}>
          <Route path="/about" element={<About />} />
        </Route>
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
