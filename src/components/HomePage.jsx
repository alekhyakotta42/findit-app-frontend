import finditPic from "../assets/findit-pic.png";

// Show the main dashboard actions and short app introduction.
function HomePage({
  itemCount,
  showInfo,
  onOpenLost,
  onOpenFound,
  onOpenListings,
  onToggleInfo,
}) {
  return (
    <main className="main">
      <h1 className="page-title">FindIt Dashboard</h1>
      <img
        src={finditPic}
        alt="Community members sharing lost and found boxes"
        className="findit-image"
      />
      <div className="button-group">
        <button
          type="button"
          className="lost-btn"
          onClick={onOpenLost}
        >
          Report a Lost Item
        </button>
        <button
          type="button"
          className="found-btn"
          onClick={onOpenFound}
        >
          Report a Found Item
        </button>
        <button
          type="button"
          className="listings-btn"
          onClick={onOpenListings}
        >
          View Listings ({itemCount})
        </button>
      </div>
      <p className="tagline">
        <strong>FindIt:</strong> Smartly connecting lost and found items.
        <br />
        Powered by community.{" "}
        <a href="#learn-more" onClick={onToggleInfo}>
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
    </main>
  );
}

export default HomePage;
