const express = require("express");
const router = express.Router();

const upload = require("../uploads/upload");
const Food = require("../models/food");

const {
  getHomePage,
  getAddFoodPage,
  addFood,
  viewFoods,
  getFoodById,
  getEditFoodPage,
  updateFood,
  deleteFood,
} = require("../controller/foodController");

// Home Page
router.get("/", getHomePage);

// Add Food Page
router.get("/add-food", getAddFoodPage);

// Save Food
router.post("/add-food", upload.single("image"), addFood);

// View All Foods
router.get("/view-food", viewFoods);

// Single Food Details
router.get("/food/:id", getFoodById);

// Edit Food Page
router.get("/edit-food/:id", getEditFoodPage);

// Update Food
router.post(
  "/update-food/:id",
  upload.single("image"),
  updateFood
);


router.post("/website-rate", async (req, res) => {
  try {
    const rating = req.body.rating;

    console.log("Rating:", rating);

    // TODO: save in DB if needed

    return res.json({
      success: true,
      message: "Rating saved"
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Error"
    });
  }
});


// Delete Food
router.get("/delete-food/:id", deleteFood);

module.exports = router;