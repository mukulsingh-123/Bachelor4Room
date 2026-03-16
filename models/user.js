const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const Schema = mongoose.Schema;

const UserSchema = new Schema({
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
  },
  role: {
    type: String,
    enum: ["bachelor", "landlord", "admin"],
    default: "bachelor"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Adds username, hash, salt, and passport authentication methods
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", UserSchema);
