const Listing = require("../models/listing");
const Payment = require("../models/payment");

// INDEX (with filters & search)
module.exports.index = async (req, res) => {
  try {
    const {
      priceMin,
      priceMax,
      roomType,
      location,
      bachelorAllowed,
      country,
      nearbyCollege,
      wifi,
      search,
    } = req.query;

    let filter = {};

    if (search && search.trim() !== "") {
      filter.$or = [
        { title: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
        { location: new RegExp(search, "i") },
        { nearbyCollege: new RegExp(search, "i") },
      ];
    }

    if (priceMin || priceMax) {
      filter.price = {};
      if (priceMin) filter.price.$gte = Number(priceMin);
      if (priceMax) filter.price.$lte = Number(priceMax);
    }

    if (roomType && roomType !== "any") filter.roomType = roomType;
    if (location && location.trim() !== "")
      filter.location = new RegExp(location, "i");

    if (bachelorAllowed === "true") filter.bachelorAllowed = true;
    else if (bachelorAllowed === "false") filter.bachelorAllowed = false;

    if (country && country.trim() !== "")
      filter.country = new RegExp(country, "i");
    if (nearbyCollege && nearbyCollege.trim() !== "")
      filter.nearbyCollege = new RegExp(nearbyCollege, "i");

    if (wifi === "true") filter.wifi = true;
    else if (wifi === "false") filter.wifi = false;

    const allListings = await Listing.find(filter).sort({ createdAt: -1 });
    res.render("listings/index.ejs", {
      allListings,
      filterValues: req.query,
    });
  } catch (err) {
    console.error(err);
    req.flash("error", "Error fetching listings.");
    res.redirect("/");
  }
};

// NEW FORM
module.exports.renderNewform = (req, res) => {
  res.render("listings/new.ejs");
};

// SHOW (WITH PAYMENT CHECK)
module.exports.showListing = async (req, res) => {
  const { id } = req.params;

  try {
    const listing = await Listing.findById(id)
      .populate({
        path: "reviews",
        populate: { path: "author" },
      })
      .populate("owner");

    if (!listing) {
      req.flash("error", "Listing not found");
      return res.redirect("/listings");
    }

    let hasPaid = false;

    if (req.user) {
      const payment = await Payment.findOne({
        user: req.user._id,
        listing: listing._id,
        status: "paid",
      });
      if (payment) hasPaid = true;
    }

    res.render("listings/show.ejs", { listing, hasPaid });
  } catch (err) {
    console.error(err);
    req.flash("error", "Invalid Listing ID");
    res.redirect("/listings");
  }
};

// CREATE
module.exports.createListing = async (req, res) => {
  try {
    const { listing } = req.body;

    if (!listing.mobileNumber) {
      req.flash("error", "Mobile number is required");
      return res.redirect("/listings/new");
    }

    listing.owner = req.user._id;

    if (req.file) {
      listing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    const newListing = new Listing(listing);
    await newListing.save();
    return newListing;
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not create listing.");
    res.redirect("/listings/new");
  }
};

// EDIT FORM
module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image?.url || "";
  originalImageUrl = originalImageUrl.replace(
    "/upload",
    "/upload/h_300,w_250"
  );

  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

// UPDATE
module.exports.updateListing = async (req, res) => {
  try {
    const { id } = req.params;
    const { listing } = req.body;

    if (!listing.mobileNumber) {
      req.flash("error", "Mobile number is required");
      return res.redirect(`/listings/${id}/edit`);
    }

    let updatedListing = await Listing.findByIdAndUpdate(id, listing, {
      new: true,
      runValidators: true,
    });

    if (req.file) {
      updatedListing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
      await updatedListing.save();
    }

    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${id}`);
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not update listing.");
    res.redirect(`/listings/${req.params.id}/edit`);
  }
};

// DELETE
module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
};
