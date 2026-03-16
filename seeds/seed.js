const mongoose = require("mongoose");
const Listing = require("../models/listing");
const listings = require("./listings");

mongoose.connect("mongodb://127.0.0.1:27017/bachelors4-room")
    .then(() => console.log("✅ MongoDB connected for seeding"))
    .catch(err => {
        console.error("❌ Connection error:", err);
        process.exit(1);
    });

const seedDB = async () => {
    try {
        await Listing.deleteMany({});
        const inserted = await Listing.insertMany(listings);
        console.log(`🌱 Database seeded with ${inserted.length} listings!`);
    } catch (err) {
        console.error("❌ Seeding error:", err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
