const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  foodName: {
    type: String,
    required: true,
  },
  resName: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: [
      "Cakes N Pastries",
      "Fast Food",
      "Beverages",
      "Chinese",
      "Coffee",
      "Punjabi",
      "Italian",
      "South-Indian",
      "Desserts",
      "Gujarati-Thali",
      "Maxican",
      "North-Indian",
    ],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  image: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("food", foodSchema);
