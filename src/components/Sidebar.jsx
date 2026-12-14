import ActionButton from "./ActionButton";

// The signed-in navigation menu is kept separate from the public header.
function Sidebar({
  currentPage,
  onOpenHome,
  onOpenListings,
  onOpenLost,
  onOpenFound,
}) {
  // Mark the selected page with a clear white background.
  function linkClass(pageName) {
    if (currentPage === pageName) {
      return "bg-white text-slate-800";
    }
    return "text-white hover:bg-slate-700";
  }

  return (
    <aside className="w-56 shrink-0 bg-slate-800 p-4 text-white">
      <h2 className="mb-4 px-3 text-lg font-bold">Dashboard</h2>

      <nav className="flex flex-col gap-2" aria-label="Dashboard navigation">
        <ActionButton
          className={linkClass("home")}
          onClick={onOpenHome}
        >
          Home
        </ActionButton>

        <ActionButton
          className={linkClass("listings")}
          onClick={onOpenListings}
        >
          Listings
        </ActionButton>

        <ActionButton
          className={linkClass("lost")}
          onClick={onOpenLost}
        >
          Report Lost
        </ActionButton>

        <ActionButton
          className={linkClass("found")}
          onClick={onOpenFound}
        >
          Report Found
        </ActionButton>
      </nav>
    </aside>
  );
}

export default Sidebar;
