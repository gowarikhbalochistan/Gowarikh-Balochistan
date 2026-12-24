import React from "react";
import Admin from "./Admin.jsx";
import Dashboard from "./Dashboard.jsx";
const categories = [
  { name: "Photographs", detail: "Visual history and memories", icon: "▧" },
  { name: "Videos", detail: "Documentaries and recordings", icon: "▷" },
  { name: "Audio", detail: "Voices, music and oral history", icon: "♫" },
  { name: "Documents", detail: "Books, records and archives", icon: "▤" },
  { name: "Articles", detail: "Research, stories and knowledge", icon: "✎" },
];

export default function App() {
  const path = window.location.pathname;

  if (path === "/admin") {
    return <Admin />;
  }
if (path === "/dashboard") {
  return <Dashboard />;
}
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">G</span>
          <span>
            <strong>Gowarikh</strong>
            <small>BALOCHISTAN DIGITAL ARCHIVE</small>
          </span>
        </a>
        <nav>
          <a href="#archive">Explore Archive</a>
          <a href="#about">About</a>
          <a className="admin-link" href="/admin">Admin Login</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A DIGITAL HOME FOR OUR HERITAGE</span>
          <h1>Preserving our past.<br /><em>Connecting our future.</em></h1>
          <p>
            An open digital archive dedicated to preserving the history,
            culture, language, literature and collective memories of Balochistan.
          </p>
          <a className="primary-button" href="#archive">Explore the Archive ↗</a>
        </div>
        <div className="hero-note">
          <span>OUR PURPOSE</span>
          <p>History deserves to be preserved, remembered and shared.</p>
        </div>
      </section>

      <section className="archive-section" id="archive">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DISCOVER & EXPLORE</span>
            <h2>Explore the Archive</h2>
          </div>
          <p>Explore different collections of Balochistan's heritage.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a className="category-card" href="#archive" key={category.name}>
              <span className="category-icon">{category.icon}</span>
              <h3>{category.name}</h3>
              <p>{category.detail}</p>
              <span className="card-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <span className="eyebrow">ABOUT THE PROJECT</span>
        <h2>A living archive for generations to come.</h2>
        <p>
          Gowarikh Balochistan aims to collect, organize and make accessible
          historical records, photographs, publications, audio and visual
          materials related to Balochistan.
        </p>
      </section>

      <footer>
        <strong>Gowarikh Balochistan</strong>
        <span>Preserving heritage. Sharing knowledge.</span>
        <small>© {new Date().getFullYear()} Gowarikh Balochistan</small>
      </footer>
    </main>
  );
}
