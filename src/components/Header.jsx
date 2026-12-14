import "./Header.css";

// Show the app title and top-right links for every page.
function Header({ currentUser, onGoHome, onOpenAbout, onSignOut }) {
  return (
    <header className="header">
      {/* The logo returns the user to the correct Home or Login screen. */}
      <span
        className="logo"
        onClick={onGoHome}
        role="link"
        tabIndex={0}
        onKeyDown={function (event) {
          if (event.key === "Enter" || event.key === " ") {
            onGoHome();
          }
        }}
      >
        FindIt
      </span>

      <div className="header-actions">
        {/* The About link is available before and after login. */}
        <a
          href="#about"
          className="about-link"
          onClick={function (event) {
            event.preventDefault();
            onOpenAbout();
          }}
        >
          About
        </a>

        {/* Sign Out appears only after a user logs in. */}
        {currentUser && (
          <button
            type="button"
            className="signout-btn"
            onClick={onSignOut}
          >
            Sign Out
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
