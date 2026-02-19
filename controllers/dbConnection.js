const mongoose = require("mongoose");
require("dotenv").config();

const dbConnection = async () => {
  // connecting to database
  const connectionString = process.env.MONGODB_URI;

  try {
    await mongoose.connect(connectionString);
    console.log("Database Connected!");
  } catch (err) {
    console.log("Connection Error!" + err);
  }
};

module.exports = { dbConnection };
