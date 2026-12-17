import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostsList from "./pages/PostsList";
import PostDetail from "./pages/PostDetail";
import UsersList from "./pages/UsersList";
import UserProfile from "./pages/UserProfile";
import NewPost from "./pages/NewPost";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/articles" element={<PostsList />} />
            <Route path="/articles/:id" element={<PostDetail />} />
            <Route path="/auteurs" element={<UsersList />} />
            <Route path="/auteurs/:id" element={<UserProfile />} />
            <Route path="/nouveau" element={<NewPost />} />
            <Route path="/favoris" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <div className="footer-inner">
            <span>MiniBlog Explorer — Lecture, écriture &amp; découvertes</span>
            <div className="footer-links">
              <Link to="/articles">Articles</Link>
              <Link to="/auteurs">Auteurs</Link>
              <Link to="/nouveau">Écrire</Link>
              <Link to="/favoris">Favoris</Link>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
