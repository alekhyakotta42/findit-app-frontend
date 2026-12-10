import { useState } from "react";
import "./Listings.css";

const CATEGORY_LABELS = {
  personal_items: "Personal Items",
  bags_and_gear: "Bags & Gear",
  electronics: "Electronics",
  keys_and_cards: "Keys & IDs",
  clothing_and_accessories: "Clothing & Accessories",
  household_and_school: "Household & School",
  other: "Other",
};

function getCategoryLabel(categoryValue) {
  if (categoryValue && CATEGORY_LABELS[categoryValue]) {
    return CATEGORY_LABELS[categoryValue];
  }
  return CATEGORY_LABELS.other;
}

function Listings({ items, onBackHome, onOpenForm }) {
  // Filter states: "all", "lost", or "found"
  const [typeFilter, setTypeFilter] = useState("all");

  // "all" or a category key from CATEGORY_LABELS
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Text typed into the search bar
  const [searchText, setSearchText] = useState("");

  // Item currently opened in the details box (or null when closed)
  const [selectedItem, setSelectedItem] = useState(null);

  let safeItems = [];
  if (items) {
    safeItems = items;
  }

  // Toggle Lost/Found filter; clicking the active one again resets to "all"
  function handleToggleFilter(chosenType) {
    if (typeFilter === chosenType) {
      setTypeFilter("all");
    } else {
      setTypeFilter(chosenType);
    }
  }

  // Reset search, type, and category filters back to default
  function handleResetFilters() {
    setSearchText("");
    setTypeFilter("all");
    setCategoryFilter("all");
  }

  // Filter items by type, category, and search text
  const visibleItems = safeItems.filter(function (item) {
    if (typeFilter === "lost" && item.type !== "lost") {
      return false;
    }

    if (typeFilter === "found" && item.type !== "found") {
      return false;
    }

    const categoryKey = item.category ? item.category : "other";
    const categoryLabel = getCategoryLabel(categoryKey);

    if (categoryFilter !== "all" && categoryKey !== categoryFilter) {
      return false;
    }

    const cleanSearch = searchText.trim().toLowerCase();
    if (cleanSearch === "") {
      return true;
    }

    const titleMatch = item.title.toLowerCase().includes(cleanSearch);
    const locationMatch = item.location.toLowerCase().includes(cleanSearch);
    const descriptionMatch = item.description
      .toLowerCase()
      .includes(cleanSearch);
    const categoryMatch =
      categoryKey.toLowerCase().includes(cleanSearch) ||
      categoryLabel.toLowerCase().includes(cleanSearch);

    return titleMatch || locationMatch || descriptionMatch || categoryMatch;
  });

  return (
    <section className="listings-section">
      <div className="listings-top-bar">
        <button type="button" className="back-btn" onClick={onBackHome}>
          &larr; Back to Home
        </button>
      </div>

      <h2>Reported Items</h2>

      <div className="filter-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search for items..."
          value={searchText}
          onChange={function (event) {
            setSearchText(event.target.value);
          }}
        />

        <select
          aria-label="Filter by item status"
          className="type-select"
          value={typeFilter}
          onChange={function (event) {
            setTypeFilter(event.target.value);
          }}
        >
          <option value="all">All Items</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <div className="toggle-group">
          <button
            type="button"
            className={
              typeFilter === "lost" ? "toggle-btn active" : "toggle-btn"
            }
            onClick={function () {
              handleToggleFilter("lost");
            }}
          >
            Lost
          </button>

          <button
            type="button"
            className={
              typeFilter === "found" ? "toggle-btn active" : "toggle-btn"
            }
            onClick={function () {
              handleToggleFilter("found");
            }}
          >
            Found
          </button>
        </div>

        <select
          aria-label="Filter by category"
          className="category-select"
          value={categoryFilter}
          onChange={function (event) {
            setCategoryFilter(event.target.value);
          }}
        >
          <option value="all">Category</option>
          <option value="personal_items">{CATEGORY_LABELS.personal_items}</option>
          <option value="bags_and_gear">{CATEGORY_LABELS.bags_and_gear}</option>
          <option value="electronics">{CATEGORY_LABELS.electronics}</option>
          <option value="keys_and_cards">{CATEGORY_LABELS.keys_and_cards}</option>
          <option value="clothing_and_accessories">
            {CATEGORY_LABELS.clothing_and_accessories}
          </option>
          <option value="household_and_school">
            {CATEGORY_LABELS.household_and_school}
          </option>
          <option value="other">{CATEGORY_LABELS.other}</option>
        </select>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={handleResetFilters}
        >
          Clear Filters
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

      {selectedItem && (
        <div className="details-box">
          <h3>{selectedItem.title}</h3>
          <p>{selectedItem.description}</p>
          <p>
            <strong>Category:</strong> {getCategoryLabel(selectedItem.category)}
          </p>
          <p>
            <strong>Location:</strong> {selectedItem.location}
          </p>
          <button
            type="button"
            onClick={function () {
              setSelectedItem(null);
            }}
          >
            Close Details
          </button>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <p className="empty-message">
          No matching items to show. Try clearing your filter or clicking
          &ldquo;+ Report Item&rdquo;.
        </p>
      ) : (
        <div className="listings-grid">
          {visibleItems.map(function (item) {
            let badgeText = "LOST";
            let badgeClass = "badge badge-lost";

            if (item.type === "found") {
              badgeText = "FOUND";
              badgeClass = "badge badge-found";
            }

            let dateLabel = "";
            if (item.dateText) {
              dateLabel = item.dateText;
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
                  <p className="listing-category">
                    Category: {getCategoryLabel(item.category)}
                  </p>

                  <div className="listing-meta">
                    <span>{item.location}</span>
                    {dateLabel && <span>{dateLabel}</span>}
                  </div>

                  <button
                    type="button"
                    className="details-btn"
                    onClick={function () {
                      setSelectedItem(item);
                    }}
                  >
                    View Details
                  </button>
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