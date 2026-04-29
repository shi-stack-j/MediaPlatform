// ========================================
// HomePage.jsx - Updated to use ArticlesContext
// Ab service functions ki jagah context se data aata hai
// Filtering bhi context ke getByCategory() se hoti hai
// ========================================

import { useState, useEffect } from "react";
import NewsCard from "../components/NewsCard";
import CategoryFilter from "../components/CategoryFilter";
import Loader from "../components/Loader";
import { useArticles } from "../context/ArticlesContext";
import { categories } from "../services/dummyData";
import "./HomePage.css";

const ARTICLES_PER_PAGE = 6;

function HomePage() {
  const { getByCategory } = useArticles(); // Context se filter function

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Category change hone par articles filter karo
  // Fake loading delay rakh rahe hain taaki UX natural lage
  useEffect(() => {
    setLoading(true);
    setCurrentPage(1);

    // getByCategory ab context se call ho raha hai (service se nahi)
    const timer = setTimeout(() => {
      const filtered = getByCategory(activeCategory);
      setArticles(filtered);
      setLoading(false);
    }, 400); // Thoda delay

    return () => clearTimeout(timer); // Cleanup
  }, [activeCategory, getByCategory]);

  // Pagination
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = articles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);

  return (
    <div className="home-page">
      {/* Hero */}
      <div className="hero-section">
        <h1>📰 Latest News & Updates</h1>
        <p>Stay informed with top stories from India and around the world</p>
      </div>

      <div className="home-container">
        {/* Category filter buttons */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {loading ? (
          <Loader />
        ) : (
          <>
            {currentArticles.length === 0 ? (
              <p className="no-results">No articles in this category.</p>
            ) : (
              <div className="articles-grid">
                {currentArticles.map((article) => (
                  // key prop zaroori hai — React list rendering ke liye
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}

            {/* Pagination buttons */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  ← Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? "active" : ""}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  className="page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default HomePage;
