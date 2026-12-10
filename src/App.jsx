
 import { useState } from "react";
import "./App.css";
import finditPic from "./assets/findit-pic.png";
import ItemForm from "./components/ItemForm";
import Listings from "./components/Listings";

function App() {
  const [showInfo, setShowInfo] = useState(false);

  // Controls which view is displayed: "home", "form", or "listings"
  const [currentPage, setCurrentPage] = useState("home");

  // Passes "lost" or "found" to ItemForm
  const [itemType, setItemType] = useState("lost");

  // Stores submitted items for the Listings page
  const [items, setItems] = useState([]);

  function handleOpenForm(type) {
    setItemType(type);
    setCurrentPage("form");
  }

  function handleGoHome() {
    setCurrentPage("home");
  }

  function handleOpenListings() {
    setCurrentPage("listings");
  }

  function handleAddItem(newItem) {
    const itemWithDate = {
      id: newItem.id,
      type: newItem.type,
      title: newItem.title,
      category: newItem.category ? newItem.category : "other",
      location: newItem.location,
      description: newItem.description,
      image: newItem.image,
      dateText: "Dec 9, 2026",
    };

    setItems(function (prevItems) {
      return [itemWithDate, ...prevItems];
    });

    // Return to the home page after submitting an item
    setCurrentPage("home");
  }

  function handleLearnMore(event) {
    event.preventDefault();
    setShowInfo(function (prev) {
      return !prev;
    });
  }

  return (
    <div className="page">
      <header className="header">
        <span className="logo" onClick={handleGoHome}>
          FindIt
        </span>
      </header>

      <main className="main">
        {currentPage === "form" && (
          <section className="form-section">
            <button type="button" className="back-btn" onClick={handleGoHome}>
              &larr; Back to Home
            </button>

            <ItemForm
              itemType={itemType}
              onAddItem={handleAddItem}
              onClose={handleGoHome}
            />
          </section>
        )}

        {currentPage === "listings" && (
          <Listings
            items={items}
            onBackHome={handleGoHome}
            onOpenForm={handleOpenForm}
          />
        )}

        {currentPage === "home" && (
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
                onClick={function () {
                  handleOpenForm("lost");
                }}
              >
                Report a Lost Item
              </button>

              <button
                type="button"
                className="found-btn"
                onClick={function () {
                  handleOpenForm("found");
                }}
              >
                Report a Found Item
              </button>

              <button
                type="button"
                className="listings-btn"
                onClick={handleOpenListings}
              >
                View Listings ({items.length})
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

 
