require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const imageRoutes = require("./routes/imageRoute");

const app = express();
const port = process.env.PORT || 3000;


// middleware
app.use(express.json());

// server uploads folder
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/images", imageRoutes);


// db connection
async function dbconnection() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed", error);
  }
}

dbconnection();


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});