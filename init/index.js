const mongoose = require("mongoose");
const initData = require("./data.js"); // Assuming this exports an array of listings
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Bachelors4_Room";

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    // Clear existing listings
    await Listing.deleteMany({});

    // Add owner to each listing
    const listingsWithOwner = initData.map((obj) => ({
      ...obj,
      owner: "688db7c3ce8a7562b178c29b", // your owner id
    }));

    // Insert listings
    await Listing.insertMany(listingsWithOwner);

    console.log("Data was initialized");
  } catch (err) {
    console.error("Error during DB initialization:", err);
  } finally {
    // Close connection if you want
    await mongoose.disconnect();
  }
}

main();
