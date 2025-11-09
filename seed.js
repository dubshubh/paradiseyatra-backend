require("dotenv").config();
const mongoose = require("mongoose");
const Package = require("./models/Package");

const MONGO_URI = process.env.MONGO_URI;

const seedData = [
  {
    title: "Pondicherry and Mahabalipuram Tour Package",
    shortDescription:
      "Explore heritage temples, beaches, and French colonial beauty.",
    destination: "Pondicherry & Mahabalipuram",
    country: "India",
    location: "Chennai - Mahabalipuram - Pondicherry",
    image:
      "https://backendparadise-backend.glwcvg.easypanel.host/uploads/image-1759830263795-668690363.webp",
    category: "Popular Packages",
    price: 12999,
    duration: "5 Days",
    rating: 4.8,
    description:
      "Discover Chennai, Mahabalipuram, and Pondicherry in our 5N/6D tour package - heritage temples, French colonial charm, beaches, and spiritual retreats like Auroville and Sri AuroBindo Ashram.",
    slug: "pondicherry-mahabalipuram-tour",
  },
  {
    title: "Shimla – Manali – Kasol Tour",
    shortDescription:
      "Snowy hills, adventure, and peaceful valleys await in Himachal.",
    destination: "Shimla - Manali - Kasol",
    country: "India",
    location: "Himachal Pradesh",
    image:
      "https://backendparadise-backend.glwcvg.easypanel.host/uploads/image-1757155009267-949116696.jpg",
    category: "Trending Destinations",
    price: 18999,
    duration: "6 Days",
    rating: 4.9,
    description:
      "Enjoy snow-clad mountains, rivers, and adventure in Himachal Pradesh. Perfect for couples and thrill-seekers.",
    slug: "shimla-manali-kasol-tour",
  },
  {
    title: "Goa Adventure and Beach Fun",
    shortDescription:
      "Relax and party at India's most loved beach destination.",
    destination: "Goa",
    country: "India",
    location: "Goa, India",
    image:
      "https://backendparadise-backend.glwcvg.easypanel.host/uploads/image-1759829151428-809340560.avif",
    category: "Adventure Tours",
    price: 15999,
    duration: "4 Days",
    rating: 4.7,
    description:
      "Enjoy water sports, nightlife, and sandy beaches of Goa. This 4-day trip includes beach resorts, parasailing, and unforgettable sunsets.",
    slug: "goa-adventure-tour",
  },
];

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    await Package.deleteMany(); // Clear existing
    await Package.insertMany(seedData);
    console.log("✅ Seed data added successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
})();
