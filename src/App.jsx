import { useEffect, useState } from "react";
import "./App.css";
import finditPic from "./assets/findit-pic.png";
import Login from "./components/Login";
import ItemForm from "./components/ItemForm";
import Listings from "./components/Listings";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { loadListings, saveListings } from "./services/listingsStorage";

function getCurrentDateLabel() {
  // Create a short date label for a newly reported item.
  const today = new Date();
  return today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function App() {
  // These values control which screen and user details are shown.
  const [showInfo, setShowInfo] = useState(false);
  // Start the app at Login whenever the page loads or the app restarts.
  const [currentPage, setCurrentPage] = useState("login");
  // Keep the simple frontend-only login text after a successful login.
  const [currentUser, setCurrentUser] = useState(null);
  // Remember which report form to show while the app stays open.
  const [itemType, setItemType] = useState("lost");
  const [items, setItems] = useState(function () {
    return loadListings();
  });

  // Save new or changed listings whenever the items list changes.
  useEffect(function () {
    saveListings(items);
  }, [items]);

  function handleLoginSuccess(userData) {
    // Save the login details and open Listings as the dashboard start page.
    setCurrentUser(userData);
    setCurrentPage("listings");
  }

  // Clear signed-in user and return to the landing/login screen
  function handleSignOut() {
    setCurrentUser(null);
    setShowInfo(false);
    setCurrentPage("login");
    setItemType("lost");
  }

  function handleOpenForm(type) {
    // Remember lost or found, then open the matching form.
    setItemType(type);
    setCurrentPage("form");
  }

  function handleGoHome() {
    // Visitors return to Login; signed-in users return to Home.
    if (currentUser) {
      setCurrentPage("home");
    } else {
      setCurrentPage("login");
    }
  }

  function handleOpenListings() {
    // Open the page that shows all listings.
    setCurrentPage("listings");
  }

  function handleOpenAbout() {
    // Open the separate page that explains FindIt.
    setCurrentPage("about");
  }

  // Open Lost or Found from the dashboard menu.
  function handleOpenReport(type) {
    handleOpenForm(type);
  }

  function handleAddItem(newItem) {
    // Add the report date and mark the item as user-created.
    const itemWithDate = {
      id: newItem.id ? newItem.id : "item-" + Date.now(),
      type: newItem.type,
      title: newItem.title,
      category: newItem.category ? newItem.category : "other",
      location: newItem.location,
      description: newItem.description,
      image: newItem.image,
      dateText: newItem.dateText ? newItem.dateText : getCurrentDateLabel(),
      // This item was made by a user, so it can show the Remove button.
      isSeed: false,
    };

    setItems(function (prevItems) {
      return [itemWithDate, ...prevItems];
    });
  }

  function handleClaimItem(itemId) {
    // Mark only the selected found item as claimed.
    setItems(function (prevItems) {
      return prevItems.map(function (item) {
        if (item.id === itemId) {
          return { ...item, status: "claimed" };
        }
        return item;
      });
    });
  }

  // Remove one user-created listing from the browser list.
  function handleRemoveItem(itemId) {
    setItems(function (prevItems) {
      return prevItems.filter(function (item) {
        // Sample seed items stay in place and cannot be removed.
        if (item.isSeed) {
          return true;
        }
        return item.id !== itemId;
      });
    });
  }

  function handleLearnMore(event) {
    // Show or hide the short app description.
    event.preventDefault();
    setShowInfo(function (prev) {
      return !prev;
    });
  }

  return (
    <div className="page">
      {/* Separate Header component receives actions from App. */}
      <Header
        currentUser={currentUser}
        onGoHome={handleGoHome}
        onOpenAbout={handleOpenAbout}
        onSignOut={handleSignOut}
      />

      {currentUser ? (
        // Signed-in pages use a dashboard layout with a left sidebar.
        <div className="flex min-h-0 flex-1">
          <Sidebar
            currentPage={currentPage === "form" ? itemType : currentPage}
            onOpenHome={handleGoHome}
            onOpenListings={handleOpenListings}
            onOpenLost={function () {
              handleOpenReport("lost");
            }}
            onOpenFound={function () {
              handleOpenReport("found");
            }}
          />

          <main className="main">
            {currentPage === "form" && (
              <section className="form-section">
                <ItemForm
                  itemType={itemType}
                  onAddItem={handleAddItem}
                  onGoToListings={handleOpenListings}
                  onClose={handleGoHome}
                />
              </section>
            )}

            {currentPage === "listings" && (
              <Listings
                items={items}
                onOpenForm={handleOpenForm}
                onClaimItem={handleClaimItem}
                onRemoveItem={handleRemoveItem}
              />
            )}

            {currentPage === "about" && (
              <section className="about-page">
                <div className="about-card">
                  <h2>About FindIt</h2>
                  <p>
                    FindIt helps college and community members report lost items,
                    share found items, and reconnect belongings with their owners.
                  </p>
                  <p>
                    Users can browse listings, filter by item status or category,
                    add a report, claim an available found item, or remove their
                    own reported item.
                  </p>
                </div>
              </section>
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
        </div>
      ) : (
        <main className="main">
          {currentPage === "login" && (
            <Login onLoginSuccess={handleLoginSuccess} />
          )}

          {currentPage === "about" && (
            <section className="about-page">
              <div className="about-card">
                <h2>About FindIt</h2>
                <p>
                  FindIt helps college and community members report lost items,
                  share found items, and reconnect belongings with their owners.
                </p>
                <p>
                  Users can browse listings, filter by item status or category,
                  add a report, claim an available found item, or remove their
                  own reported item.
                </p>
              </div>
            </section>
          )}
        </main>
      )}

      <footer className="footer">
        <p>&copy; 2026 FindIt. Designed with care in O&apos;Fallon.</p>
      </footer>
    </div>
  );
}

export default App;