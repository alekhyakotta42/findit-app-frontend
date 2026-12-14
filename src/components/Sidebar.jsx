import ActionButton from "./ActionButton";
import { useLocation } from "react-router-dom";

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
      return "bg-white text-slate-800";
    }
    return "text-white hover:bg-slate-700";
  }

  return (
    <aside className="w-56 shrink-0 bg-slate-800 p-4 text-white">
      <h2 className="mb-4 px-3 text-lg font-bold">Dashboard</h2>

      <nav className="flex flex-col gap-2" aria-label="Dashboard navigation">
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
