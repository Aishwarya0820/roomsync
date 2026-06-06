/*What’s happening here (simple)
You are creating a new collection: PG
Each PG is linked to a user (owner)
👉 This is called relationship in MongoDB*/

const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    rent: {
      type: Number,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    genderPreference: {
      type: String,
      enum: ["Male", "Female", "Any"],
      default: "Any"
    },
    available: {
      type: Boolean,
      default: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    image: {
      type: String,
      default: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    category: {
      type: String,
      enum: ["PG", "Hostel", "Room", "Flat"],
      default: "Room"
    },
    images: {
      type: [String],
      default: []
    },
    amenities: {
      type: [String],
      default: ["WiFi", "Water Purifier", "Security Camera"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);