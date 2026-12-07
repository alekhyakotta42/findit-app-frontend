import { useState } from "react";
import "./App.css";
import finditPic from "./assets/findit-pic.png";

function App() {
  const [showInfo, setShowInfo] = useState(false);

  function handleLostClick() {
    alert("Opening Report a Lost Item...");
  }

  function handleFoundClick() {
    alert("Opening Report a Found Item...");
  }

  function handleLearnMore(event) {
    event.preventDefault();
    setShowInfo(!showInfo);
  }

  return (
    <div className="page">
      <header className="header">
        <span className="logo">FindIt</span>
      </header>

      <main className="main">
        <img
          src={finditPic}
          alt="Community members sharing lost and found boxes"
          className="findit-image"
        />

        <div className="button-group">
          <button type="button" className="lost-btn" onClick={handleLostClick}>
            Report a Lost Item
          </button>

          <button type="button" className="found-btn" onClick={handleFoundClick}>
            Report a Found Item
          </button>
        </div>

        <p className="tagline">
          <strong>FindIt:</strong> Smartly connecting lost and found items.
          <br />
          Powered by community.{" "}
          <a href="#learn-more" onClick={handleLearnMore}>
            {showInfo ? "Hide details." : "Learn more."}
          </a>
        </p>

        {showInfo && (
          <div className="info-box">
            <p>
              Report a lost or found item with helpful details so neighbors can
              reconnect items with their owners quickly.
            </p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 FindIt. Designed with care in O&apos;Fallon.</p>
      </footer>
    </div>
  );
}

export default App;