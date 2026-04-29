// ========================================
// App.jsx - Root component (updated with Auth + Articles providers)
// AuthProvider aur ArticlesProvider ne saare components ko wrap kiya hai
// Ab har component mein useAuth() aur useArticles() kaam karega
// ========================================

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { ArticlesProvider } from "./context/ArticlesContext";

// Route guard
import ProtectedRoute from "./components/ProtectedRoute";

// Components
import Navbar from "./components/Navbar";

// Pages
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import SearchPage from "./pages/SearchPage";
import LoginPage from "./pages/LoginPage";
import AddNewsPage from "./pages/AddNewsPage";

import "./App.css";

function App() {
  // Dark mode state — localStorage mein save hota hai
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    // AuthProvider → ArticlesProvider → Router
    // Is order mein hona zaroori hai taaki context sahi kaam kare
    <AuthProvider>
      <ArticlesProvider>
        <Router>
          <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

          <main className="main-content">
            <Routes>
              {/* Public routes — bina login ke access */}
              <Route path="/" element={<HomePage />} />
              <Route path="/categories" element={<CategoryPage />} />
              <Route path="/article/:id" element={<NewsDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Protected route — sirf logged-in users */}
              <Route
                path="/add-news"
                element={
                  <ProtectedRoute>
                    <AddNewsPage />
                  </ProtectedRoute>
                }
              />

              {/* 404 fallback */}
              <Route
                path="*"
                element={
                  <div className="not-found">
                    <h2>404 — Page Not Found 😕</h2>
                    <p>Yeh page exist nahi karta.</p>
                  </div>
                }
              />
            </Routes>
          </main>

          <footer className="app-footer">
            <p>📰 NewsHub &copy; 2026 — College Project | Built with React.js</p>
          </footer>
        </Router>
      </ArticlesProvider>
    </AuthProvider>
  );
}

export default App;
