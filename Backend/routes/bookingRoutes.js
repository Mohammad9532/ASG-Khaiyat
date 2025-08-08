const express = require("express");
const {
  bookingControllers,
  bookingInsertControllers,
  bookingRangeControllers,
  bookingDeleteControllers,
  bookingUpdateControllers,
  fetchLastDateRecords,
} = require("../controllers/bookingControllers");
const { userAuthentication } = require("../middlewares/authMiddlewares");
const routes = express.Router();
routes.get("/booking-lookup", userAuthentication, bookingControllers);
routes.post("/create-booking", userAuthentication, bookingInsertControllers);
routes.post("/range-booking", userAuthentication, bookingRangeControllers);
routes.delete("/delete-booking", userAuthentication, bookingDeleteControllers);
routes.put("/update-booking", userAuthentication, bookingUpdateControllers);
routes.get("/booking-last-records", userAuthentication, fetchLastDateRecords);
module.exports = routes;
