const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isLandlord, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const { storage } = require("../cloudConfig.js");
const multer = require("multer");
const upload = multer({ storage });

// Import Notification model
const Notification = require("../models/notification.js");

// Index (with search support) & Create
router.route("/")
  .get(wrapAsync(listingController.index)) 
  .post(
    isLoggedIn,
    isLandlord,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(async (req, res) => {
      const listing = await listingController.createListing(req, res);

      if (listing) {
        const newNotif = new Notification({
          user: req.user._id,
          message: `You added a new room: ${listing.title} 🎉`,
          listing: listing._id,
        });
        await newNotif.save();

        req.flash("success", "New room added and notification created!");
        return res.redirect(`/listings/${listing._id}`);
      }
    })
  );

// New Listing Form
router.get("/new", isLoggedIn, isLandlord, listingController.renderNewform);

// Show, Update, Delete
router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isLandlord,
    isOwner,
    upload.single("listing[image]"), // <== Must match the form input name exactly
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isLandlord, isOwner, wrapAsync(listingController.destroyListing));

// Edit Form
router.get("/:id/edit", isLoggedIn, isLandlord, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
