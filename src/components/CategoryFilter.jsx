// ========================================
// CategoryFilter.jsx - Category buttons row
// Active category highlight hoti hai
// Props: categories, activeCategory, onSelect
// ========================================

import "./CategoryFilter.css";

function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat.id}
          // Active button ko alag class milti hai
          className={`cat-btn ${activeCategory === cat.id ? "active" : ""}`}
          onClick={() => onSelect(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
