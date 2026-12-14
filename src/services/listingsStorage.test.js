import { loadListings, saveListings } from "./listingsStorage";

beforeEach(() => {
  window.localStorage.clear();
});

// Check that the browser starts with the six sample listings.
test("loadListings creates and returns seed listings", () => {
  const listings = loadListings();

  expect(listings).toHaveLength(6);
  expect(listings[0].isSeed).toBe(true);
});

// Check that a user-created listing is saved and loaded by the browser.
test("saveListings stores a user-created listing", () => {
  saveListings([
    {
      id: "custom-listing",
      isSeed: false,
      type: "lost",
      title: "Test Item",
      category: "other",
      location: "Library",
      description: "Test description",
      image: "",
      dateText: "Dec 14, 2026",
    },
  ]);

  const listings = loadListings();
  const customListing = listings.find(function (listing) {
    return listing.id === "custom-listing";
  });

  expect(customListing).toBeDefined();
  expect(customListing.title).toBe("Test Item");
});
