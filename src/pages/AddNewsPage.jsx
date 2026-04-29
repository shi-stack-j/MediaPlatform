// ========================================
// AddNewsPage.jsx - News post karne ka form
// Sirf logged-in users access kar sakte hain (ProtectedRoute)
// Image upload: URL.createObjectURL se temporary preview
// ========================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useArticles } from "../context/ArticlesContext";
import { categories } from "../services/dummyData";
import "./AddNewsPage.css";

function AddNewsPage() {
  const { user } = useAuth();
  const { addArticle } = useArticles();
  const navigate = useNavigate();

  // Form fields ka state
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    category: "technology",
    source: "",
  });

  // Image preview URL (blob URL)
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Input change handler — ek hi function se sab inputs handle
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Image file select hone par — URL.createObjectURL se preview banao
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Purani blob URL revoke karo — memory leak avoid karne ke liye
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(URL.createObjectURL(file));
  };

  // Remove image preview
  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview("");
  };

  // Form submit karo
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.title.trim() || !form.description.trim() || !form.content.trim()) {
      setError("Title, description aur content — teeno fill karo!");
      return;
    }

    // addArticle call karo — ArticlesContext ke through
    addArticle({
      ...form,
      author: user.username, // Display author
      addedBy: user.username, // Delete permission check ke liye
      // Image nahi upload ki toh picsum se random image
      image: imagePreview || `https://picsum.photos/seed/${Date.now()}/600/350`,
    });

    setSubmitted(true);
    // 1.5 second baad home page pe redirect
    setTimeout(() => navigate("/"), 1500);
  };

  // Success state
  if (submitted) {
    return (
      <div className="add-success">
        <div className="success-icon">✅</div>
        <h2>Article Published!</h2>
        <p>Home page pe redirect ho raha hai...</p>
      </div>
    );
  }

  return (
    <div className="add-news-page">
      <div className="add-news-container">
        {/* Header */}
        <div className="add-news-header">
          <h2>📝 Add New Article</h2>
          <p className="posting-as">
            Posting as:{" "}
            <span className={`role-badge ${user?.role}`}>{user?.username}</span>
            <span className="user-role-label"> ({user?.role})</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="add-news-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="add-title">Headline / Title *</label>
            <input
              id="add-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter a catchy headline..."
              maxLength={120}
            />
            <small className="char-count">{form.title.length}/120</small>
          </div>

          {/* Short Description */}
          <div className="form-group">
            <label htmlFor="add-desc">Short Description *</label>
            <textarea
              id="add-desc"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={2}
              placeholder="Brief summary shown on the news card..."
              maxLength={220}
            />
            <small className="char-count">{form.description.length}/220</small>
          </div>

          {/* Full Content */}
          <div className="form-group">
            <label htmlFor="add-content">Full Article Content *</label>
            <textarea
              id="add-content"
              name="content"
              value={form.content}
              onChange={handleChange}
              rows={8}
              placeholder="Write the complete article here. Use double line breaks for new paragraphs..."
            />
          </div>

          {/* Category + Source in a row */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="add-category">Category</label>
              <select
                id="add-category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {categories
                  .filter((c) => c.id !== "all")
                  .map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="add-source">Source (optional)</label>
              <input
                id="add-source"
                name="source"
                value={form.source}
                onChange={handleChange}
                placeholder="e.g. Times of India"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label>Upload Image (optional)</label>
            <div className="file-upload-area">
              {/* Hidden actual file input, custom label se trigger hoga */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                id="img-upload"
                className="file-input-hidden"
              />
              <label htmlFor="img-upload" className="file-upload-label">
                🖼️ Choose Image File
              </label>
              <p className="file-hint">
                {imagePreview
                  ? "✅ Image selected — preview below"
                  : "JPG, PNG, GIF — aur bhi type support hote hain"}
              </p>
            </div>

            {/* Image preview box */}
            {imagePreview && (
              <div className="image-preview-box">
                <img src={imagePreview} alt="Upload preview" />
                <button
                  type="button"
                  className="remove-img-btn"
                  onClick={removeImage}
                >
                  ✕ Remove Image
                </button>
              </div>
            )}
          </div>

          {/* Error message */}
          {error && <div className="form-error">⚠️ {error}</div>}

          {/* Action buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/")}
            >
              ← Cancel
            </button>
            <button type="submit" className="submit-btn">
              📤 Publish Article
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNewsPage;
