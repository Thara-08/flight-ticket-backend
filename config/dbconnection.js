const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://tharani19082002_db_user:thara19@cluster0.c3bgtwo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("DB connection failed ❌", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;