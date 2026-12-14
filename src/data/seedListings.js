// Pictures used for the sample lost and found items.
import blueBackpackImage from "../assets/seed-listings/blue-backpack.jpg";
import silverBottleImage from "../assets/seed-listings/silver-water-bottle.jpg";
import wirelessEarbudsImage from "../assets/seed-listings/wireless-earbuds.jpg";
import studentIdImage from "../assets/seed-listings/student-id-card.png";
import blackHoodieImage from "../assets/seed-listings/black-hoodie.jpg";
import scientificCalculatorImage from "../assets/seed-listings/scientific-calculator.jpg";

// Sample listings shown when the browser has no saved listings.
// isSeed marks these items so they cannot be removed.
const seedListings = [
  {
    id: "seed-blue-backpack",
    isSeed: true,
    type: "lost",
    title: "Blue Backpack",
    category: "bags_and_gear",
    location: "Student Center",
    description: "A blue backpack with a laptop sleeve and green keychain.",
    dateText: "Dec 10, 2026",
    image: blueBackpackImage,
  },
  {
    id: "seed-silver-water-bottle",
    isSeed: true,
    type: "found",
    title: "Silver Water Bottle",
    category: "household_and_school",
    location: "Library - 2nd Floor",
    description: "Silver insulated bottle found near the study tables.",
    dateText: "Dec 11, 2026",
    image: silverBottleImage,
  },
  {
    id: "seed-wireless-earbuds",
    isSeed: true,
    type: "lost",
    title: "Wireless Earbuds",
    category: "electronics",
    location: "Science Building",
    description: "Black wireless earbuds in a small charging case.",
    dateText: "Dec 12, 2026",
    image: wirelessEarbudsImage,
  },
  {
    id: "seed-student-id",
    isSeed: true,
    type: "found",
    title: "Student ID Card",
    category: "keys_and_cards",
    location: "Cafeteria",
    description: "A student ID card found on a table near the entrance.",
    dateText: "Dec 12, 2026",
    image: studentIdImage,
  },
  {
    id: "seed-black-hoodie",
    isSeed: true,
    type: "lost",
    title: "Black Hoodie",
    category: "clothing_and_accessories",
    location: "Campus Gym",
    description: "Black hooded sweatshirt with a small university logo.",
    dateText: "Dec 13, 2026",
    image: blackHoodieImage,
  },
  {
    id: "seed-calculator",
    isSeed: true,
    type: "found",
    title: "Scientific Calculator",
    category: "household_and_school",
    location: "Mathematics Classroom",
    description: "A scientific calculator found after the afternoon class.",
    dateText: "Dec 13, 2026",
    image: scientificCalculatorImage,
  },
];

export default seedListings;
