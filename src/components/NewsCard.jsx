// ========================================
// NewsCard.jsx - Updated with delete button
// Delete button logic:
//   - Normal user: sirf apne posts delete kar sakta hai
//   - Admin: koi bhi post delete kar sakta hai
// "Your Post" badge bhi dikhta hai — apne posts identify karne ke liye
// ========================================

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useArticles } from "../context/ArticlesContext";
import "./NewsCard.css";

function NewsCard({ article }) {
  const navigate = useNavigate();
  const { user } = useAuth(); // Current logged-in user
  const { deleteArticle } = useArticles(); // Delete function from context

  // "Read More" click → detail page
  const handleReadMore = () => {
    navigate(`/article/${article.id}`);
  };

  // Delete button click → confirm karo phir delete
  const handleDelete = () => {
    const confirmed = window.confirm(
      `"${article.title}" — yeh article delete karna chahte ho?`
    );
    if (confirmed) {
      deleteArticle(article.id);
    }
  };

  // ============================================================
  // Delete button dikhao ya nahi?
  // Condition: user logged in hai AND
  //   (user admin hai OR article usi user ka hai)
  // ============================================================
  const canDelete =
    user && (user.role === "admin" || article.addedBy === user.username);

  // Logged-in user ka apna post hai?
  const isOwnPost = user && article.addedBy === user.username;

  // Category badge colors
  const categoryColors = {
    technology: "#2563eb",
    sports: "#16a34a",
    business: "#d97706",
    entertainment: "#9333ea",
  };

  return (
    <div className="news-card">
      {/* Image */}
      <div className="card-img-wrapper">
        <img
          src={article.image}
          alt={article.title}
          className="card-img"
          onError={(e) => {
            e.target.src = "https://picsum.photos/seed/fallback/600/350";
          }}
        />
        {/* Category badge */}
        <span
          className="category-badge"
          style={{ backgroundColor: categoryColors[article.category] || "#555" }}
        >
          {article.category.toUpperCase()}
        </span>

        {/* "Your Post" indicator — sirf owner ko dikhega */}
        {isOwnPost && (
          <span className="your-post-badge">✏️ Your Post</span>
        )}
      </div>

      {/* Card body */}
      <div className="card-body">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-desc">{article.description}</p>

        {/* Meta */}
        <div className="card-meta">
          <span>✍️ {article.author || article.addedBy}</span>
          <span>📅 {article.date}</span>
        </div>

        {/* Actions row: Read More + Delete */}
        <div className="card-actions">
          <button className="read-more-btn" onClick={handleReadMore}>
            Read More →
          </button>

          {/* Delete button — conditionally dikhao */}
          {canDelete && (
            <button className="delete-btn" onClick={handleDelete} title="Delete article">
              🗑️ Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
