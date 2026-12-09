import "../App.css";

function Listings({ items, onBackHome, onOpenForm }) {
  return (
    <section className="listings-section">
      <div className="listings-top-bar">
        <button type="button" className="back-btn" onClick={onBackHome}>
          &larr; Back to Home
        </button>

        {onOpenForm && (
          <button
            type="button"
            className="report-item-btn"
            onClick={function () {
              onOpenForm("lost");
            }}
          >
            + Report Item
          </button>
        )}
      </div>

      <h2>Reported Items</h2>

      {!items || items.length === 0 ? (
        <p className="empty-message">
          No items submitted yet. Click &ldquo;+ Report Item&rdquo; or go back
          to Home to report a lost or found item.
        </p>
      ) : (
        <div className="listings-grid">
          {items.map(function (item) {
            let badgeText = "LOST";
            let badgeClass = "badge badge-lost";

            if (item.type === "found") {
              badgeText = "FOUND";
              badgeClass = "badge badge-found";
            }

            return (
              <article key={item.id} className="listing-card">
                <div className="listing-image-wrapper">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="listing-image"
                    />
                  ) : (
                    <div className="listing-placeholder">No Image</div>
                  )}
                  <span className={badgeClass}>{badgeText}</span>
                </div>

                <div className="listing-body">
                  <h3>{item.title}</h3>
                  <p className="listing-description">{item.description}</p>
                  <p className="listing-location">{item.location}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Listings;