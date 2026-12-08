import { useState } from "react";
import "./App.css";
import finditPic from "./assets/findit-pic.png";
import ItemForm from "./components/ItemForm";

function App() {
  const [showInfo, setShowInfo] = useState(false);
  const [activeForm, setActiveForm] = useState(null);

  function handleLostClick() {
    setActiveForm("lost");
  }

  function handleFoundClick() {
    setActiveForm("found");
  }

  function handleCloseForm() {
    setActiveForm(null);
  }

  function handleLearnMore(event) {
    event.preventDefault();
    setShowInfo((prev) => !prev);
  }

  return (
    <div className="page">
      <header className="header">
        <span className="logo">FindIt</span>
      </header>

      <main className="main">
        {activeForm ? (
          <section className="form-section">
            <button
              type="button"
              className="back-btn"
              onClick={handleCloseForm}
            >
              &larr; Back to Home
            </button>

            <ItemForm itemType={activeForm} onClose={handleCloseForm} />
          </section>
        ) : (
          <>
            <img
              src={finditPic}
              alt="Community members sharing lost and found boxes"
              className="findit-image"
            />

            <div className="button-group">
              <button
                type="button"
                className="lost-btn"
                onClick={handleLostClick}
              >
                Report a Lost Item
              </button>

              <button
                type="button"
                className="found-btn"
                onClick={handleFoundClick}
              >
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
                  Report a lost or found item with helpful details so neighbors
                  can reconnect items with their owners quickly.
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 FindIt. Designed with care in O&apos;Fallon.</p>
      </footer>
    </div>
  );
}

export default App;