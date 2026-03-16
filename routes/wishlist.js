const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlist.js");
const { isLoggedIn } = require("../middleware.js");

// Middleware to check if user is a student (not landlord)
const isStudent = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "Please login first");
    return res.redirect("/login");
  }

  if (req.user.role === "landlord") {
    req.flash("error", "Wishlist is only for students, not property owners!");
    return res.redirect("/listings");
  }

  next();
};

// GET wishlist
router.get("/", isLoggedIn, isStudent, wishlistController.getWishlist);

// Add to wishlist
router.post("/add", isLoggedIn, isStudent, wishlistController.addToWishlist);

// Remove from wishlist
router.post("/remove", isLoggedIn, isStudent, wishlistController.removeFromWishlist);

// Check if in wishlist
router.get("/check/:listingId", isLoggedIn, isStudent, wishlistController.isInWishlist);

module.exports = router;
