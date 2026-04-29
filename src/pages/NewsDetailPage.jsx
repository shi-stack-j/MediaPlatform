// ========================================
// NewsDetailPage.jsx - Full article detail page
// URL se article ID read karke data fetch karta hai
// useParams hook se ID milta hai — React Router ka feature
// ========================================

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchArticleById } from "../services/newsService";
import "./NewsDetailPage.css";

function NewsDetailPage() {
  // URL se article ID nikaalo — e.g. /article/3 => id = "3"
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null); // Article data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(false); // Error state

  useEffect(() => {
    // ID change hone par naya article fetch karo
    setLoading(true);
    setError(false);
    fetchArticleById(id)
      .then((data) => {
        if (!data) {
          setError(true); // Article nahi mila
        } else {
          setArticle(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  // Category colors — badge ke liye
  const categoryColors = {
    technology: "#2563eb",
    sports: "#16a34a",
    business: "#d97706",
    entertainment: "#9333ea",
  };

  if (loading) return <Loader />;

  // Article nahi mila toh error message dikhao
  if (error || !article) {
    return (
      <div className="detail-error">
        <h2>😕 Article not found!</h2>
        <p>The article you are looking for does not exist.</p>
        <button onClick={() => navigate("/")} className="back-btn">
          ← Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        {/* Back button — previous page pe jaao */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* Category badge */}
        <span
          className="detail-category-badge"
          style={{
            backgroundColor: categoryColors[article.category] || "#555",
          }}
        >
          {article.category.toUpperCase()}
        </span>

        {/* Article title */}
        <h1 className="detail-title">{article.title}</h1>

        {/* Meta info */}
        <div className="detail-meta">
          <span>✍️ {article.author}</span>
          <span>📅 {article.date}</span>
          <span>📰 {article.source}</span>
        </div>

        {/* Hero image */}
        <img
          src={article.image}
          alt={article.title}
          className="detail-img"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/900x400?text=No+Image";
          }}
        />

        {/* Full article content */}
        <div className="detail-content">
          {/* Content ko paragraphs mein split kar ke render karte hain */}
          {article.content.split("\n\n").map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewsDetailPage;
