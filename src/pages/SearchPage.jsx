// ========================================
// SearchPage.jsx - Updated to use ArticlesContext
// URL ke ?q= param se keyword read karta hai
// Context ke searchArticles() se results aate hain
// ========================================

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";
import { useArticles } from "../context/ArticlesContext";
import "./SearchPage.css";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFromUrl = searchParams.get("q") || "";

  const { searchArticles } = useArticles(); // Context se search function

  const [inputVal, setInputVal] = useState(queryFromUrl);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // URL mein query hai toh automatically search karo
  useEffect(() => {
    setInputVal(queryFromUrl);
    if (queryFromUrl) {
      doSearch(queryFromUrl);
    }
  }, [queryFromUrl]);

  const doSearch = (keyword) => {
    setLoading(true);
    setSearched(true);
    // Context search — thoda delay ke saath
    setTimeout(() => {
      const data = searchArticles(keyword);
      setResults(data);
      setLoading(false);
    }, 400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    setSearchParams({ q: trimmed }); // URL update karo
    doSearch(trimmed);
  };

  return (
    <div className="search-page">
      <div className="search-container">
        <h2 className="page-heading">🔍 Search News</h2>

        {/* Search form */}
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Search by keyword, topic, or category..."
            className="search-input"
          />
          <button type="submit" className="search-submit-btn">
            Search
          </button>
        </form>

        {loading ? (
          <Loader />
        ) : searched ? (
          <>
            <p className="results-count">
              {results.length > 0
                ? `Found ${results.length} result(s) for "${queryFromUrl}"`
                : `No results for "${queryFromUrl}"`}
            </p>
            {results.length > 0 ? (
              <div className="articles-grid">
                {results.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="no-search-results">
                <p>
                  😔 Try different keywords like:{" "}
                  <em>cricket, Apple, IPL, Sensex, startup...</em>
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="search-placeholder">
            <p>💡 Type a keyword above to search</p>
            <p>
              Try: <strong>cricket</strong>, <strong>Apple</strong>,{" "}
              <strong>Neeraj</strong>, <strong>startup</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchPage;
