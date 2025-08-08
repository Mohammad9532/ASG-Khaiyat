const mongoose = require("mongoose");
const deliverySchema = new mongoose.Schema(
  {
    billNo: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
    },
    date: {
      type: Date,
      required: true,
    },
    amountType: {
      type: String,
      trim: true,
      lowercase: true,
      default: "cash",
      enum: ["cash", "atm", "adib"],
    },
    noOfUpdates: {
      type: Number,
      default: 0,
    },
    remarks: {
      type: String,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);
module.exports.naseemDelivery = mongoose.model(
  "naseemDelivery",
  deliverySchema
);
module.exports.galaxyZakhirDelivery = mongoose.model(
  "galaxyZakhirDelivery",
  deliverySchema
);
module.exports.gaidaTailorDelivery = mongoose.model(
  "gaidaTailorDelivery",
  deliverySchema
);
module.exports.gawaniDelivery = mongoose.model(
  "starAlGawaniDelivery",
  deliverySchema
);
module.exports.gaidaMnasirDelivery = mongoose.model(
  "gaidaMnasirDelivery",
  deliverySchema
);
module.exports.brocarTailorsDelivery = mongoose.model(
  "brocarsTailorsDelivery",
  deliverySchema
);
module.exports.gawaniMadamDelivery = mongoose.model(
  "gawaniMadamDelivery",
  deliverySchema
);
module.exports.slashBoutiqueDelivery = mongoose.model(
  "slashBoutiqueDelivery",
  deliverySchema
);
module.exports.azmiEmbroideredDelivery = mongoose.model(
  "azmiEmbroideredDelivery",
  deliverySchema
);
module.exports.alBariekLamaaDelivery = mongoose.model(
  "alBariekLamaaDelivery",
  deliverySchema
);
module.exports.galaxyBranchDelivery = mongoose.model(
  "galaxyBranchDelivery",
  deliverySchema
);
module.exports.alGaidaMadamDelivery = mongoose.model(
  "alGaidaMadamDelivery",
  deliverySchema
);
