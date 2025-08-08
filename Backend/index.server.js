const express = require("express");
const database = require("./config/database");
const cors = require("cors");
const app = express();
const env = require("dotenv");

//middleware
env.config();
const port = process.env.URL_PORT || 8081;

app.use(cors());
// data base
database();
app.use(express.json());
//===========================routes

const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const deliveryRoutes = require("./routes/deliveryRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
//=============================API
app.use("/api", userRoutes);
app.use("/api", bookingRoutes);
app.use("/api", deliveryRoutes);
app.use("/api", expenseRoutes);
app.listen(port, () => {
  console.log(`Listening the port no ${port}`);
});
