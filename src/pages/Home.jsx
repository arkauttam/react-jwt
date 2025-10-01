import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

export default function Home() {
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  console.log("isAuthenticated", isAuthenticated)
  console.log("user", user)
  return (
    <div className="container">
      <h1 className="title">Home Page</h1>
      <p className="subtitle">Welcome to the homepage with Redux example</p>
      {!isAuthenticated ? (
        <div className="button-group">
          <Link className="btn" to="/signup">Signup</Link>
          <Link className="btn" to="/login">Login</Link>
        </div>
      ) : (
        null
      )}
    </div>
  )
}