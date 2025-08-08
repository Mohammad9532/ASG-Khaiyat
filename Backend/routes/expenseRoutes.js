const express = require("express");
const {
  createExpenseControllers,
  allRecordsExpenseController,
  rangeExpenseControllers,
  deleteExpenseControllers,
  updateExpenseControllers,
  lastDateExpenseRecords,
} = require("../controllers/expenseControllers");
const { userAuthentication } = require("../middlewares/authMiddlewares");

const routes = express.Router();
routes.post(
  "/auth-create-expense",
  userAuthentication,
  createExpenseControllers
);
routes.get(
  "/auth-all-expense-records",
  userAuthentication,
  allRecordsExpenseController
);
routes.post("/auth-expense-range", userAuthentication, rangeExpenseControllers);
routes.delete(
  "/auth-delete-expense",
  userAuthentication,
  deleteExpenseControllers
);
routes.put(
  "/auth-update-expense",
  userAuthentication,
  updateExpenseControllers
);
routes.get("/expense-last-records", userAuthentication, lastDateExpenseRecords);
module.exports = routes;
