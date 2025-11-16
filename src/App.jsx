import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AuthPage from "./components/AuthPage";
import "./App.css";

// --- mock data for carousel ---
const destinations = [
  { id: 1, name: "Santorini, Greece", image: "./photolib/santorini.jpeg" },
  { id: 2, name: "Kyoto, Japan", image: "./photolib/kyoto.jpeg" },
  { id: 3, name: "Hallstatt, Austria", image: "./photolib/halsatt.jpeg" },
  { id: 4, name: "Bora Bora, French Polynesia", image: "./photolib/borabora.jpeg" },
  { id: 5, name: "Amalfi Coast, Italy", image: "./photolib/amalfi.jpeg" },
];

// --- simple horizontal carousel ---
const Carousel = ({ activeIndex }) => {
  return (
    <div className="home-carousel">
      <div
        className="home-carousel-track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {destinations.map((item) => (
          <div key={item.id} className="home-carousel-item">
            <img src={item.image} alt={item.name} />
            <div className="home-slide-caption">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- HOME PAGE (hero + carousel) ---
const HomePage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % destinations.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  useEffect(() => {
    const interval = setInterval(handleNext, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="home-hero">
      <div className="home-text">
        <h1>Around the world with Company</h1>
        <p>
          Discover new adventures, connect with people, and explore the globe with us.
        </p>
        <button className="home-explore-btn">EXPLORE MORE</button>
      </div>

      <div className="home-carousel-section">
        <Carousel activeIndex={activeIndex} />
        <div className="home-carousel-nav">
          <button
            className="home-carousel-btn"
            type="button"
            onClick={handlePrev}
          >
            ❮
          </button>
          <button
            className="home-carousel-btn"
            type="button"
            onClick={handleNext}
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
};

// --- SMALL PAGES ---
const TripsPage = () => (
  <div className="page">
    <h1>Trips Page</h1>
    <p>Explore all our travel destinations and adventures here.</p>
  </div>
);

const AboutPage = () => (
  <div className="page">
    <h1>About Us</h1>
    <p>We are a travel company helping you explore the world with ease.</p>
  </div>
);

const ContactPage = () => (
  <div className="page">
    <h1>Contact Us</h1>
    <p>Email: support@company.com</p>
  </div>
);

// --- MAIN APP ---
function App() {
  const [isAuthVisible, setAuthVisible] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <Header onLoginClick={() => setAuthVisible(true)} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trips" element={<TripsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Auth overlay */}
        {isAuthVisible && (
          <div className="auth-overlay">
            <div
              className="auth-overlay-backdrop"
              onClick={() => setAuthVisible(false)}
            />
            <div className="auth-overlay-content">
              <AuthPage onClose={() => setAuthVisible(false)} />
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
