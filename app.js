const express = require("express");
const path= require("path");
const connectDB = require("./config/db");

const app = express();

connectDB();
app.set("view engine","ejs");

app.use(express.static(path.join(__dirname,"public")))
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

const foodRoutes = require("./routes/foodRoutes");
app.use("/", foodRoutes);

app.get("/",(req,res)=>{
    res.render("index");
})

app.listen(8000,()=>{
    console.log("server running on port 8000");
})