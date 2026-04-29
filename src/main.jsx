// ========================================
// main.jsx - React application ka entry point
// Yahan React DOM ko HTML se connect karte hain
// index.html mein jo <div id="root"> hai, usme React mount hota hai
// ========================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Global styles pehle import karo
import App from "./App.jsx"; // Main App component

// document.getElementById("root") — index.html ka div select karta hai
// createRoot — React 18 ka naya root API
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
