const mongoose = require("mongoose");
const connectDB = (req, res) => {
  try {
    const conn = mongoose.connect(process.env.MONGO_URL);
    if (conn) {
      console.log("Connection Successful");
    } else {
      console.log("Something went wrong in connection url");
    }
  } catch (error) {
    console.log(error);
  }
};
module.exports = connectDB;
