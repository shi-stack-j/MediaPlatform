// ========================================
// ArticlesContext.jsx - Articles ka global state
// Add / Delete / Filter / Search — sab yahan hota hai
// dummyData se initialize hota hai, phir user posts add ho sakte hain
// ========================================

import { createContext, useState, useContext } from "react";
import { dummyArticles } from "../services/dummyData";

const ArticlesContext = createContext(null);

export function ArticlesProvider({ children }) {
  // Dummy articles se initialize karo
  // addedBy: "admin" — matlab sirf admin delete kar sakta hai inhe
  const [articles, setArticles] = useState(
    dummyArticles.map((a) => ({ ...a, addedBy: "admin" }))
  );

  // Naya article add karo — user ne post kiya
  const addArticle = (data) => {
    const newArticle = {
      id: Date.now(), // Unique ID ke liye timestamp
      ...data,
      date: new Date().toISOString().split("T")[0], // Aaj ki date
    };
    // Naye article ko top pe add karo
    setArticles((prev) => [newArticle, ...prev]);
  };

  // Article delete karo by ID
  const deleteArticle = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  // Category ke hisaab se filter karo — pages pe use hoga
  const getByCategory = (category) => {
    if (category === "all") return articles;
    return articles.filter((a) => a.category === category);
  };

  // Keyword search — title, description, category mein dhundho
  const searchArticles = (keyword) => {
    const lower = keyword.toLowerCase();
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(lower) ||
        a.description.toLowerCase().includes(lower) ||
        a.category.toLowerCase().includes(lower) ||
        (a.author && a.author.toLowerCase().includes(lower))
    );
  };

  return (
    <ArticlesContext.Provider
      value={{ articles, addArticle, deleteArticle, getByCategory, searchArticles }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}

// Custom hook
export function useArticles() {
  return useContext(ArticlesContext);
}
