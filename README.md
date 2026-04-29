# 📰 NewsHub — Modern Media Platform

NewsHub is a professional, production-ready React news platform designed to deliver a seamless news consumption and management experience. It features role-based access control, real-time filtering, global search, and a beautiful dark/light mode interface.

---

## 🚀 Features

### 👤 For Users
- **Dynamic News Feed:** Browse latest news articles with clean, responsive cards.
- **Category Filtering:** Filter news by Technology, Sports, Business, and Entertainment.
- **Global Search:** Find articles instantly using the integrated search engine.
- **Personalized Access:** Login to unlock posting capabilities.
- **Article Management:** Users can post their own articles and delete them if needed.
- **Dark Mode:** Seamlessly switch between light and dark themes (persisted in local storage).

### 🛡️ For Admins
- **Full Moderation:** Admins have the authority to delete any post on the platform.
- **Enhanced Badge System:** Admins are identified with a distinct role badge.
- **System Control:** Manage all content to ensure platform integrity.

---

## 🛠️ Tech Stack

- **Frontend:** React.js 19 (Vite)
- **Routing:** React Router DOM 7
- **State Management:** React Context API
- **Styling:** Vanilla CSS3 (Custom Design System)
- **HTTP Client:** Axios (Ready for API integration)
- **Icons:** Emoji-based & Custom CSS icons
- **Build Tool:** Vite 8

---

## 📂 Project Structure

```text
MediaPlatform/
├── public/              # Static assets (favicon, etc.)
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # Reusable UI components (Navbar, NewsCard, Loader)
│   ├── context/         # Global State (AuthContext, ArticlesContext)
│   ├── pages/           # Main view components (HomePage, LoginPage, etc.)
│   ├── services/        # Mock API services and dummy data
│   ├── App.jsx          # Root component & Routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & Variable tokens
├── index.html           # HTML template
├── package.json         # Project dependencies & scripts
└── vite.config.js       # Vite configuration
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/mediaplatform.git
   cd mediaplatform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📖 Usage

### Example Flows

1. **Authentication:**
   - **User Login:** Enter any username to log in as a standard user.
   - **Admin Login:** Use username `admin` and password `admin123` for full access.

2. **Posting News:**
   - Navigate to the **"Add News"** page (must be logged in).
   - Fill in the headline, description, content, and category.
   - Upload an image or use the auto-generated fallback.
   - Click **Publish** to see it live on the homepage.

3. **Managing Content:**
   - Users will see a **"Your Post"** badge on articles they created.
   - Owners and Admins will see a **"🗑️ Delete"** button on eligible cards.

---

## 📡 API Simulation (newsService.js)

The project currently uses a simulated backend service for easy testing.

| Method | Function | Description |
|--------|----------|-------------|
| `GET` | `fetchAllArticles()` | Returns all articles with a simulated delay. |
| `GET` | `fetchByCategory(cat)`| Returns articles filtered by specific category. |
| `GET` | `fetchArticleById(id)`| Returns details for a single article. |
| `POST`| `searchArticles(query)`| Searches titles and descriptions for keywords. |

---

## 🖼️ Screenshots

> [!NOTE]
> Add your project screenshots here to showcase the UI.

| Homepage (Light Mode) | News Detail Page |
|:---:|:---:|
| ![Homepage Placeholder](https://via.placeholder.com/600x350?text=Homepage+Light+Mode) | ![Detail Placeholder](https://via.placeholder.com/600x350?text=News+Detail+View) |

| Add News Form | Dark Mode Preview |
|:---:|:---:|
| ![Form Placeholder](https://via.placeholder.com/600x350?text=Add+News+Form) | ![Dark Mode Placeholder](https://via.placeholder.com/600x350?text=Dark+Mode+Interface) |

---

## 🔮 Future Improvements

- [ ] **Backend Integration:** Replace the dummy service with a real Node.js/Express backend.
- [ ] **Database Persistence:** Move from local state to MongoDB or PostgreSQL.
- [ ] **User Profiles:** Add profile pages and "Saved Articles" feature.
- [ ] **Newsletter:** Implement email notifications for breaking news.
- [ ] **Image Storage:** Integrate Cloudinary or AWS S3 for real image uploads.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Built with ❤️ by [Your Name/Team]*
