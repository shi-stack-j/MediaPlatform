// ========================================
// Loader.jsx - Loading state dikhane ke liye
// Jab data fetch ho raha hota hai tab yeh dikhta hai
// ========================================

import "./Loader.css";

function Loader() {
  return (
    <div className="loader-wrapper">
      <div className="spinner"></div>
      <p className="loader-text">Loading news... Please wait</p>
    </div>
  );
}

export default Loader;
