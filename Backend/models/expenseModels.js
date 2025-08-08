const mongoose = require("mongoose");
const expenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "Amount is required"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    dept: {
      type: String,
      trim: true,
      lowercase: true,
      default: "piece-expense",
      enum: ["profit", "shop-expense", "piece-expense"],
    },
    cat: {
      type: String,
      trim: true,
      lowercase: true,
      required: [true, "Category is required"],
    },
    name: {
      type: String,
      trim: true,
      lowercase: true,
      required: [true, "Name is required"],
    },
    remarks: {
      type: String,
      trim: true,
      lowercase: true,
    },
    noOfUpdates: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports.naseemExpense = mongoose.model("naseemExpense", expenseSchema);
module.exports.galaxyZakhirExpense = mongoose.model(
  "galaxyZakhirExpense",
  expenseSchema
);
module.exports.gaidaTailorExpense = mongoose.model(
  "gaidaTailorExpense",
  expenseSchema
);
module.exports.gawaniExpense = mongoose.model(
  "starAlGawaniExpense",
  expenseSchema
);
module.exports.gaidaMnasirExpense = mongoose.model(
  "gaidaMnasirExpense",
  expenseSchema
);
module.exports.brocarTailorsExpense = mongoose.model(
  "brocarsTailorsExpense",
  expenseSchema
);
module.exports.gawaniMadamExpense = mongoose.model(
  "gawaniMadamExpense",
  expenseSchema
);
module.exports.slashBoutiqueExpense = mongoose.model(
  "slashBoutiqueExpense",
  expenseSchema
);
module.exports.azmiEmbroideredExpense = mongoose.model(
  "azmiEmbroideredExpense",
  expenseSchema
);
module.exports.alBariekLamaaExpense = mongoose.model(
  "alBariekLamaaExpense",
  expenseSchema
);
module.exports.galaxyBranchExpense = mongoose.model(
  "galaxyBranchExpense",
  expenseSchema
);
module.exports.alGaidaMadamExpense = mongoose.model(
  "alGaidaMadamExpense",
  expenseSchema
);
