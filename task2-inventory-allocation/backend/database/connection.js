const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/inventory-allocation";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("Connected to MongoDB:", mongoose.connection.name);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.error("Make sure MongoDB is running: mongod");
    process.exit(1);
  }
};

mongoose.connection.on("error", (err) => {
  console.error("MongoDB error:", err);
});

module.exports = { connectDB, mongoose };
