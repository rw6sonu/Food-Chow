const Food = require("../models/food");

// Home Page
const getHomePage = async (req, res) => {
  try {
    const foods = await Food.find();

    res.render("index", {
      foods,
      success: req.query.success,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

// Add Food Page
const getAddFoodPage = (req, res) => {
  res.render("addFood");
};

// Save Food
const addFood = async (req, res) => {
  try {
    await Food.create({
      foodName: req.body.foodName,
      resName: req.body.resName,
      location: req.body.location,
      category: req.body.category,
      quantity: req.body.quantity,
      price: req.body.price,
      rating: Number(req.body.rating || 0),
      image: req.file ? req.file.filename : "",
    });

      res.render("addFood", {
      success: "Your Order Placed Successfully"
    });


  } catch (err) {
    console.log(err);
    res.status(500).send("Error while adding food");
  }
};

// View Foods
const viewFoods = async (req, res) => {
  try {
    const foods = await Food.find();

    res.render("viewFood", {
      foods,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

// Single Food Details
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).send("Food Not Found");
    }

    res.render("food-details", { food });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

// Edit Page
const getEditFoodPage = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).send("Food Not Found");
    }

    res.render("editFood", { food });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

// Update Food
const updateFood = async (req, res) => {
  try {
    const updateData = {
      foodName: req.body.foodName,
      resName: req.body.resName,
      location: req.body.location,
      category: req.body.category,
      quantity: req.body.quantity,
      price: req.body.price,
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    await Food.findByIdAndUpdate(req.params.id, updateData);

    res.redirect("/view-food");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error while updating food");
  }
};

// Delete Food
const deleteFood = async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);

    res.redirect("/view-food");
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  getHomePage,
  getAddFoodPage,
  addFood,
  viewFoods,
  getFoodById,
  getEditFoodPage,
  updateFood,
  deleteFood,
  
};