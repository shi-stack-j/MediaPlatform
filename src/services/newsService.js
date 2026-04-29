// ========================================
// newsService.js - Yahan data fetch karne ka logic hai
// Abhi dummy data use kar rahe hain
// Real API aane par yahan fetch/axios call lagana
// ========================================

import { dummyArticles } from "./dummyData";

// Thoda delay simulate karte hain — loading state dikhane ke liye
const fakeDelay = (ms = 800) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Saare articles fetch kar ke return karta hai
export const fetchAllArticles = async () => {
  await fakeDelay();
  return dummyArticles;
};

// Category ke hisaab se filter karta hai
// Agar 'all' category hai toh sab show karo
export const fetchByCategory = async (category) => {
  await fakeDelay();
  if (category === "all") return dummyArticles;
  return dummyArticles.filter((article) => article.category === category);
};

// ID se single article dhundho — detail page ke liye
export const fetchArticleById = async (id) => {
  await fakeDelay(500);
  return dummyArticles.find((article) => article.id === parseInt(id)) || null;
};

// Keyword se search karo title ya description mein
export const searchArticles = async (keyword) => {
  await fakeDelay(600);
  const lower = keyword.toLowerCase();
  return dummyArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(lower) ||
      article.description.toLowerCase().includes(lower) ||
      article.category.toLowerCase().includes(lower)
  );
};
