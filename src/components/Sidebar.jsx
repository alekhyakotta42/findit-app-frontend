import ActionButton from "./ActionButton";
import { useLocation } from "react-router-dom";
import "./Sidebar.css";

// The signed-in navigation menu is kept separate from the public header.
function Sidebar({
  onOpenHome,
  onOpenListings,
  onOpenLost,
  onOpenFound,
}) {
  // Read the browser URL so the active menu choice stays highlighted.
  const location = useLocation();

  // Mark the selected page with a clear white background.
  function linkClass(pathName) {
    if (location.pathname === pathName) {
      return "sidebar-link-active";
    }
    return "";
  }

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Dashboard</h2>

      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        <ActionButton
          className={linkClass("/")}
          onClick={onOpenHome}
        >
          Home
        </ActionButton>

        <ActionButton
          className={linkClass("/listings")}
          onClick={onOpenListings}
        >
          Listings
        </ActionButton>

        <ActionButton
          className={linkClass("/lost")}
          onClick={onOpenLost}
        >
          Report Lost
        </ActionButton>

        <ActionButton
          className={linkClass("/found")}
          onClick={onOpenFound}
        >
          Report Found
        </ActionButton>
      </nav>
    </aside>
  );
}

export default Sidebar;
