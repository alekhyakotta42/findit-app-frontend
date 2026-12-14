import Sidebar from "./Sidebar";

// Share the same dashboard sidebar around logged-in pages.
function DashboardLayout({
  children,
  onOpenHome,
  onOpenListings,
  onOpenLost,
  onOpenFound,
}) {
  return (
    <div className="dashboard-layout">
      <Sidebar
        onOpenHome={onOpenHome}
        onOpenListings={onOpenListings}
        onOpenLost={onOpenLost}
        onOpenFound={onOpenFound}
      />
      {children}
    </div>
  );
}

export default DashboardLayout;
