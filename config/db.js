const mongoose = require("mongoose");

const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("could not connect to MOngoDB:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
