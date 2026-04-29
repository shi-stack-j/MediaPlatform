// ========================================
// CategoryPage.jsx - Updated to use ArticlesContext
// URL query param se category read karta hai
// Context ke getByCategory() se filter hota hai
// ========================================

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import CategoryFilter from "../components/CategoryFilter";
import Loader from "../components/Loader";
import { useArticles } from "../context/ArticlesContext";
import { categories } from "../services/dummyData";
import "./CategoryPage.css";

function CategoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catFromUrl = searchParams.get("cat") || "all";

  const { getByCategory } = useArticles();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(catFromUrl);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    setSearchParams({ cat });
  };

  // Category change par context se filter karo
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setArticles(getByCategory(activeCategory));
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [activeCategory, getByCategory]);

  const currentCatLabel =
    categories.find((c) => c.id === activeCategory)?.label || "All";

  return (
    <div className="category-page">
      <div className="category-container">
        <h2 className="page-heading">📂 Browse by Category</h2>
        <p className="page-subheading">
          Showing: <strong>{currentCatLabel}</strong> — {articles.length} articles
        </p>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={handleCategorySelect}
        />

        {loading ? (
          <Loader />
        ) : articles.length === 0 ? (
          <p className="no-results">No articles found in this category.</p>
        ) : (
          <div className="articles-grid">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
