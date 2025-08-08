const mongoose = require("mongoose");
const bookingScehema = new mongoose.Schema(
  {
    billNo: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    name: {
      type: String,
      default: "no name",
      trim: true,
      lowercase: true,
    },
    date: {
      type: Date,
      required: true,
    },
    countryCode: {
      type: String,
      trim: true,
      default: "+971",
    },
    phone: {
      type: String,
      trim: true,
      required: [true, "phone is required"],
    },
    qty: {
      type: Number,
      default: 1,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
    },
    advance: Number,
    amountType: {
      type: String,
      trim: true,
      lowercase: true,
    },
    noOfUpdates: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      trim: true,
      default: "stock",
      lowercase: true,
    },
  },
  { timestamps: true }
);

module.exports.naseemBooking = mongoose.model("naseemBooking", bookingScehema);
module.exports.galaxyzakhirBooking = mongoose.model(
  "galaxyZakhirBooking",
  bookingScehema
);
module.exports.gaidaTailorBooking = mongoose.model(
  "gaidaTailorBooking",
  bookingScehema
);
module.exports.gawaniBooking = mongoose.model(
  "starAlGawaniBooking",
  bookingScehema
);
module.exports.gaidaMnasirBooking = mongoose.model(
  "gaidaMnasirBooking",
  bookingScehema
);
module.exports.brocarTailorsBooking = mongoose.model(
  "brocarsTailorsBooking",
  bookingScehema
);
module.exports.gawaniMadamBooking = mongoose.model(
  "gawaniMadamBooking",
  bookingScehema
);
module.exports.slashBoutiqueBooking = mongoose.model(
  "slashBoutiqueBooking",
  bookingScehema
);
module.exports.azmiEmbroideredBooking = mongoose.model(
  "azmiEmbroideredBooking",
  bookingScehema
);
module.exports.alBariekLamaaBooking = mongoose.model(
  "alBariekLamaaBooking",
  bookingScehema
);
module.exports.galaxyBranchBooking = mongoose.model(
  "galaxyBranchBooking",
  bookingScehema
);
module.exports.alGaidaMadamBooking = mongoose.model(
  "alGaidaMadamBooking",
  bookingScehema
);
