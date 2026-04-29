// ========================================
// ProtectedRoute.jsx - Route guard component
// Agar user logged in nahi hai toh login page pe redirect karo
// React Router ka Navigate component use kiya hai
// Usage: <ProtectedRoute><AddNewsPage /></ProtectedRoute>
// ========================================

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // User null hai → login page pe bhejo, replace so back button kaam na kare
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User logged in hai → children render karo
  return children;
}

export default ProtectedRoute;
