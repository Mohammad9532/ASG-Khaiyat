const express = require("express");
const {
  deliveryControllers,
  deliveryFilterControllers,
  deliveryDeleteControllers,
  deliveryUpdateControllers,
  lastDateDeliveryRecords,
} = require("../controllers/deliveryControllers");
const { userAuthentication } = require("../middlewares/authMiddlewares");
const routes = express.Router();
routes.post("/auth-create-delivery", userAuthentication, deliveryControllers);
routes.post("/range-delivery", userAuthentication, deliveryFilterControllers);
routes.delete(
  "/delete-delivery",
  userAuthentication,
  deliveryDeleteControllers
);
routes.put("/update-delivery", userAuthentication, deliveryUpdateControllers);
routes.get(
  "/delivery-last-records",
  userAuthentication,
  lastDateDeliveryRecords
);
module.exports = routes;
