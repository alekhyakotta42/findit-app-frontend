import { useState } from "react";
import "./Listings.css";

// Match category code names to readable labels
const CATEGORY_LABELS = {
  personal_items: "Personal Items",
  bags_and_gear: "Bags & Gear",
  electronics: "Electronics",
  keys_and_cards: "Keys & IDs",
  clothing_and_accessories: "Clothing & Accessories",
  household_and_school: "Household & School",
  other: "Other",
};

// Return the matching label, or "Other" if missing
function getCategoryLabel(categoryValue) {
  // Change a stored category code into a readable name.
  if (categoryValue && CATEGORY_LABELS[categoryValue]) {
    return CATEGORY_LABELS[categoryValue];
  }
  return CATEGORY_LABELS.other;
}

function Listings({ items, onOpenForm, onClaimItem, onRemoveItem }) {
  // Store filters, search text, details, claims, and report choice.
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [claimedIds, setClaimedIds] = useState([]);
  const [claimantName, setClaimantName] = useState("");
  const [claimMessage, setClaimMessage] = useState("");
  // Keep track of whether the lost/found choice should be visible.
  const [showReportChoice, setShowReportChoice] = useState(false);
  // Store the item awaiting remove confirmation in a custom modal.
  const [itemPendingRemoval, setItemPendingRemoval] = useState(null);

  // Start with an empty list if no items are passed in
  let safeItems = [];
  if (items) {
    safeItems = items;
  }

  // True if the item is already marked claimed in data or claimed during this visit
  function isItemClaimed(item) {
    // Check saved claim status or a claim made during this visit.
    if (item.status === "claimed") {
      return true;
    }
    return claimedIds.includes(item.id);
  }

  // Open the details box and clear old claim text from another item
  function handleOpenDetails(item) {
    // Open details and clear old claim messages.
    setSelectedItem(item);
    setClaimantName("");
    setClaimMessage("");
  }

  // Save the claim only if the user types a non-empty name
  function handleClaimSubmit(event) {
    // Save a claim only when the user enters a name.
    event.preventDefault();

    if (!selectedItem) {
      return;
    }

    const cleanName = claimantName.trim();

    if (cleanName === "") {
      setClaimMessage("Please enter your name before claiming.");
      return;
    }

    // Add item id once so it stays claimed
    if (!claimedIds.includes(selectedItem.id)) {
      setClaimedIds([...claimedIds, selectedItem.id]);
    }

    // Remember that this found item was claimed.
    if (onClaimItem) {
      onClaimItem(selectedItem.id);
    }

    setClaimMessage("Claimed by " + cleanName + ".");
    setClaimantName("");
  }

  // Ask before removing a user-created item, then remove it from storage.
  function handleRemoveItem(item) {
    if (!item || item.isSeed) {
      return;
    }

    // Open the custom confirmation box instead of using a browser alert.
    setItemPendingRemoval(item);
  }

  // Remove the selected item after the user confirms in the modal.
  function handleConfirmRemoval() {
    if (!itemPendingRemoval) {
      return;
    }

    const item = itemPendingRemoval;
    if (onRemoveItem) {
      onRemoveItem(item.id);
    }

    setItemPendingRemoval(null);
    setSelectedItem(null);
  }

  // Open the form for the item type the user chooses.
  function handleChooseReportType(type) {
    setShowReportChoice(false);
    if (onOpenForm) {
      onOpenForm(type);
    }
  }

  // Reset all filters and search text back to default
  function handleResetFilters() {
    // Clear the search and both listing filters.
    setSearchText("");
    setTypeFilter("all");
    setCategoryFilter("all");
  }

  // Keep only items that match type, category, and search text
  const visibleItems = safeItems.filter(function (item) {
    // Keep an item only when it matches every active filter.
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

    // Match search text against title, location, description, or category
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
      <h1>Reported Items</h1>

      {/* Search and filter controls for the listing list */}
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
              // Show the lost/found choice instead of always opening lost.
              setShowReportChoice(true);
            }}
          >
            + Report Item
          </button>
        )}
      </div>

      {/* Let the user choose which report form to open. */}
      {showReportChoice && (
        <div className="report-choice-box" role="dialog" aria-label="Choose report type">
          <p>What would you like to report?</p>
          <div className="report-choice-actions">
            <button
              type="button"
              className="report-choice-lost"
              onClick={function () {
                handleChooseReportType("lost");
              }}
            >
              Lost Item
            </button>
            <button
              type="button"
              className="report-choice-found"
              onClick={function () {
                handleChooseReportType("found");
              }}
            >
              Found Item
            </button>
            <button
              type="button"
              className="report-choice-cancel"
              onClick={function () {
                setShowReportChoice(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Show details box only when an item is selected */}
      {itemPendingRemoval && (
        <div className="remove-modal-backdrop" role="presentation">
          {/* Custom modal asks for remove confirmation without a browser alert. */}
          <div
            className="remove-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-modal-title"
          >
            <h2 id="remove-modal-title">Remove Item?</h2>
            <p>
              Remove &quot;{itemPendingRemoval.title}&quot; from the listings?
            </p>
            <div className="remove-modal-actions">
              <button
                type="button"
                className="remove-confirm-btn"
                onClick={handleConfirmRemoval}
              >
                Remove
              </button>
              <button
                type="button"
                className="remove-cancel-btn"
                onClick={function () {
                  setItemPendingRemoval(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedItem && (
        <div className="details-box">
          <h2>{selectedItem.title}</h2>
          {/* Description shows here when View Details is open */}
          <p>{selectedItem.description}</p>
          <p>
            <strong>Category:</strong> {getCategoryLabel(selectedItem.category)}
          </p>
          <p>
            <strong>Location:</strong> {selectedItem.location}
          </p>

          {/* Show claim status for found items */}
          {selectedItem.type === "found" && (
            <p>
              <strong>Status:</strong>{" "}
              {isItemClaimed(selectedItem) ? "Claimed" : "Available"}
            </p>
          )}

          {/* Show claim form only if the found item is not claimed yet */}
          {selectedItem.type === "found" && !isItemClaimed(selectedItem) && (
            <form onSubmit={handleClaimSubmit} className="claim-form">
              <label htmlFor="claimantName">Your Name to Claim:</label>
              <input
                id="claimantName"
                type="text"
                placeholder="Enter your name"
                value={claimantName}
                onChange={function (event) {
                  setClaimantName(event.target.value);
                }}
              />
              <button type="submit" className="claim-btn">
                Confirm Claim
              </button>
            </form>
          )}

          {claimMessage && <p className="claim-message">{claimMessage}</p>}

          <button
            type="button"
            onClick={function () {
              setSelectedItem(null);
              setClaimMessage("");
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
            const isFoundItem = item.type === "found";
            const itemClaimed = isItemClaimed(item);

            // Switch badge label and color if the item is found
            if (isFoundItem) {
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

                  {/* Show CLAIMED badge once a found item is claimed */}
                  {isFoundItem && itemClaimed && (
                    <span className="badge badge-claimed">CLAIMED</span>
                  )}
                </div>

                <div className="listing-body">
                  <h2>{item.title}</h2>
                  {/* Description is hidden on the card until View Details is clicked */}
                  <p className="listing-category">
                    Category: {getCategoryLabel(item.category)}
                  </p>

                  <div className="listing-meta">
                    <span>{item.location}</span>
                    {dateLabel && <span>{dateLabel}</span>}
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="details-btn"
                      onClick={function () {
                        handleOpenDetails(item);
                      }}
                    >
                      View Details
                    </button>

                    {/* Hide Claim Item once the found item is claimed */}
                    {isFoundItem && !itemClaimed && (
                      <button
                        type="button"
                        className="claim-btn"
                        onClick={function () {
                          handleOpenDetails(item);
                        }}
                      >
                        Claim Item
                      </button>
                    )}

                    {/* Only user-created items get a Remove button. */}
                    {!item.isSeed && (
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={function () {
                          handleRemoveItem(item);
                        }}
                      >
                        Remove Item
                      </button>
                    )}
                  </div>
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