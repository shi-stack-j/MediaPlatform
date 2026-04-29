// ========================================
// AuthContext.jsx - Authentication ka global state
// React Context use kiya hai taaki user info
// har component mein available ho without prop drilling
// ========================================

import { createContext, useState, useContext } from "react";

// Context banaya — initially null
const AuthContext = createContext(null);

// AuthProvider — App ko wrap karega, saare children ko user milega
export function AuthProvider({ children }) {
  // localStorage se user read karo — agar pehle se logged in hai toh session yaad rahe
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("newshu_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null; // Kuch gadbad hui toh null
    }
  });

  // ============================================================
  // login(username, password)
  // Logic:
  //   username = "admin" + password = "admin123" → role = "admin"
  //   username = "admin" + wrong password         → error
  //   koi bhi username (non-admin)               → role = "user"
  // ============================================================
  const login = (username, password) => {
    const trimmed = username.trim();
    if (!trimmed) {
      return { success: false, message: "Username daalna zaroori hai!" };
    }

    // Admin check
    if (trimmed.toLowerCase() === "admin") {
      if (password !== "admin123") {
        return {
          success: false,
          message: "Admin ka password galat hai! Try: admin123",
        };
      }
      const adminUser = { username: "admin", role: "admin" };
      setUser(adminUser);
      localStorage.setItem("newshu_user", JSON.stringify(adminUser));
      return { success: true };
    }

    // Normal user — no password required
    const normalUser = { username: trimmed, role: "user" };
    setUser(normalUser);
    localStorage.setItem("newshu_user", JSON.stringify(normalUser));
    return { success: true };
  };

  // Logout — user hata do aur localStorage clear karo
  const logout = () => {
    setUser(null);
    localStorage.removeItem("newshu_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — components mein easily use karo: const { user } = useAuth()
export function useAuth() {
  return useContext(AuthContext);
}
