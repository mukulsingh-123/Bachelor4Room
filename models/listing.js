const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
    trim: true,
  },
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
    required: true,
    min: [0, "Price must be a positive number."],
  },
  location: {
    type: String,
    required: [true, "Location is required"],
    validate: {
      validator: function (v) {
        return isNaN(v);
      },
      message: "Location must be a text name, not a number.",
    },
  },
  country: {
    type: String,
    required: [true, "Country is required"],
    validate: {
      validator: function (v) {
        return isNaN(v);
      },
      message: "Country must be a text name, not a number.",
    },
  },
  bachelorAllowed: {
    type: Boolean,
    default: true,
  },
  furnished: {
    type: Boolean,
    default: false,
  },
  wifi: {
    type: Boolean,
    default: false,
  },
  roomType: {
    type: String,
    enum: {
      values: ["Shared", "Single", "1BHK", "2BHK", "3BHK"],
      message: "Room type must be Shared, Single, 1BHK, 2BHK, or 3BHK.",
    },
    required: [true, "Room type is required"],
  },
  nearbyCollege: {
    type: String,
    required: [true, "Nearby college is required"],
    trim: true,
  },
  mobileNumber: {
    type: String,
    required: [true, "Mobile number is required"],
    validate: {
      validator: function(v) {
        return /^\d{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid 10-digit mobile number!`
    }
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

// Delete associated reviews if listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
