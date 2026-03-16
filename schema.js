const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    image: Joi.string().allow("", null), // image can be empty
    price: Joi.number().min(0).required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    bachelorAllowed: Joi.boolean(),
    furnished: Joi.boolean(),
    roomType: Joi.string().valid("Shared", "Single", "1BHK", "2BHK", "3BHK").required(),
    nearbyCollege: Joi.string().allow(""), // allow empty
    mobileNumber: Joi.string().pattern(/^\d{10}$/).required(), // ✅ mobileNumber
    wifi: Joi.boolean() // ✅ added wifi
  }).required()
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required()
  }).required()
});
