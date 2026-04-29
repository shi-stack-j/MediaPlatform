// ========================================
// LoginPage.jsx - Login form page
// Koi bhi username → normal user
// admin + admin123 → admin
// ========================================

import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Pehle se logged in hai toh home pe redirect
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Thoda fake delay — feel acha lagta hai
    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message);
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Header */}
        <div className="login-header">
          <div className="login-logo">📰</div>
          <h1>Welcome to NewsHub</h1>
          <p>Login to post & manage news articles</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username *</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose any username..."
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password{" "}
              <span className="optional">(only required for admin)</span>
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank for regular login..."
            />
          </div>

          {/* Error message */}
          {error && <div className="login-error">❌ {error}</div>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "⏳ Logging in..." : "🚀 Login"}
          </button>
        </form>

        {/* Login hints for the user */}
        <div className="login-hints">
          <div className="hint-card">
            <div className="hint-icon">👤</div>
            <strong>Normal User</strong>
            <p>Any username, no password needed</p>
            <p>Can add news &amp; delete own posts</p>
          </div>
          <div className="hint-card admin-hint">
            <div className="hint-icon">🔑</div>
            <strong>Admin Access</strong>
            {/* <p>
              Username: <code>admin</code>
            </p>
            <p>
              Password: <code>admin123</code>
            </p> */}
            <p>Can delete anyone's posts</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
