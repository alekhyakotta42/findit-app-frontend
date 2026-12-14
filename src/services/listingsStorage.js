import seedListings from "../data/seedListings";

const STORAGE_KEY = "finditListings";

// Get saved listings, or create the starter listings if none exist.
export function loadListings() {
  try {
    const storedListings = window.localStorage.getItem(STORAGE_KEY);

    // No saved listings yet, so start with the sample items.
    if (!storedListings) {
      saveListings(seedListings);
      return [...seedListings];
    }

    const parsedListings = JSON.parse(storedListings);
    // If saved data is not a list, replace it with safe starter data.
    if (!Array.isArray(parsedListings)) {
      saveListings(seedListings);
      return [...seedListings];
    }

    const seedListingsById = new Map(
      seedListings.map(function (listing) {
        return [listing.id, listing];
      })
    );

    const updatedListings = parsedListings.map(function (listing) {
      const matchingSeed = seedListingsById.get(listing.id);
      // Use the local picture for a sample item and keep its saved status.
      if (matchingSeed) {
        return { ...matchingSeed, ...listing, image: matchingSeed.image };
      }
      return listing;
    });

    seedListings.forEach(function (seedListing) {
      const alreadyExists = updatedListings.some(function (listing) {
        return listing.id === seedListing.id;
      });

      if (!alreadyExists) {
        // Add any sample item that is missing from old saved data.
        updatedListings.unshift(seedListing);
      }
    });

    saveListings(updatedListings);
    return updatedListings;
  } catch (error) {
    console.warn("Could not load listings from local storage.", error);
    return [...seedListings];
  }
}

// Save all listings to this browser for use after a refresh.
export function saveListings(listings) {
  try {
    // Store the full listings list in this browser.
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch (error) {
    console.warn("Could not save listings to local storage.", error);
  }
}
