// ========================================
// Navbar.jsx - Updated with auth features
// Logged in: username badge + role + Add News + Logout
// Logged out: Login button
// ========================================

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar({ darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth(); // Auth context se user aur logout
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  // Navbar search submit
  const handleSearch = (e) => {
    e.preventDefault();
    const val = e.target.elements.search.value.trim();
    if (val) {
      navigate(`/search?q=${encodeURIComponent(val)}`);
      closeMenu();
      e.target.reset();
    }
  };

  // Logout handle karo
  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          📰 NewsHub
        </Link>

        {/* Hamburger — mobile pe dikhega */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/categories" onClick={closeMenu}>Categories</Link>
          </li>

          {/* Search bar */}
          <li>
            <form onSubmit={handleSearch} className="navbar-search-form">
              <input
                type="text"
                name="search"
                placeholder="Search news..."
                className="navbar-search-input"
              />
              <button type="submit" className="navbar-search-btn">🔍</button>
            </form>
          </li>

          {/* Logged-in features */}
          {user ? (
            <>
              {/* Add News link — sirf logged in users ke liye */}
              <li>
                <Link to="/add-news" className="add-news-link" onClick={closeMenu}>
                  ✏️ Add News
                </Link>
              </li>

              {/* User badge — username + role */}
              <li className="user-info-item">
                <span className="user-badge">
                  {user.role === "admin" ? "👑" : "👤"} {user.username}
                </span>
                {user.role === "admin" && (
                  <span className="admin-badge">ADMIN</span>
                )}
              </li>

              {/* Logout button */}
              <li>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            /* Login link — jab logged out ho */
            <li>
              <Link to="/login" className="login-link" onClick={closeMenu}>
                🔐 Login
              </Link>
            </li>
          )}

          {/* Dark/Light toggle */}
          <li>
            <button className="dark-toggle-btn" onClick={toggleDarkMode}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
