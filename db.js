const mongoose = require("mongoose");
const dotenv = require('dotenv')
dotenv.config({
    path: './config.env'
})

const db_url = process.env.LOCAL_DB

mongoose.connect(db_url)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

module.exports = mongoose;
