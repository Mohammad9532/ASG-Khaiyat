const {
  naseemBooking,
  galaxyzakhirBooking,
  gaidaTailorBooking,
} = require("../models/bookingModels");

const bookingInsertControllers = async (req, res) => {
  //====================================================================naseema al sabah

  try {
    if (req.user.email === "naseemalsabah501@gmail.com") {
      //==================================naseem start
      const {
        billNo,
        name,
        date,
        countryCode,
        phone,
        qty,
        amount,
        advance,
        amountType,
        status,
      } = req.body;
      if (!billNo) {
        return res.status(400).send({
          billNoError: "Bill-No is required",
        });
      } else if (!name) {
        return res.status(400).send({
          nameError: "Name is required",
        });
      } else if (!date) {
        return res.status(400).send({
          dateError: "Date is required",
        });
      } else if (!phone) {
        return res.status(400).send({
          phoneError: "Phone Number is required",
        });
      } else if (!amount) {
        return res.status(400).send({
          amountError: "Amount is required",
        });
      } else {
        let bookingObj;

        if (advance !== "" && amountType !== "") {
          bookingObj = new naseemBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            advance,
            amountType,
            status,
          });
          bookingObj.save();
        } else {
          bookingObj = new naseemBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            status,
          });
          bookingObj.save();
        }

        if (bookingObj) {
          console.log("booking information", bookingObj);
          return res.status(200).send({
            success: true,
            message: "Booking created successfully!",
            booking: bookingObj,
          });
        }
      }

      //==========================================naseem end
    } else if (req.user.email === "galaxy.zakhir@gmail.com") {
      //=================================galaxy statrt
      const {
        billNo,
        name,
        date,
        countryCode,
        phone,
        qty,
        amount,
        advance,
        amountType,
        status,
      } = req.body;
      if (!billNo) {
        return res.status(400).send({
          billNoError: "Bill-No is required",
        });
      } else if (!name) {
        return res.status(400).send({
          nameError: "Name is required",
        });
      } else if (!date) {
        return res.status(400).send({
          dateError: "Date is required",
        });
      } else if (!phone) {
        return res.status(400).send({
          phoneError: "Phone Number is required",
        });
      } else if (!amount) {
        return res.status(400).send({
          amountError: "Amount is required",
        });
      } else {
        let bookingObj;

        if (advance !== "" && amountType !== "") {
          bookingObj = new galaxyzakhirBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            advance,
            amountType,
            status,
          });
          bookingObj.save();
        } else {
          bookingObj = new galaxyzakhirBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            status,
          });
          bookingObj.save();
        }

        if (bookingObj) {
          console.log("booking information", bookingObj);
          return res.status(200).send({
            success: true,
            message: "Booking created successfully!",
            booking: bookingObj,
          });
        }
      }

      //=================================galaxy end
    } else if (req.user.email === "gaidatailor@gmail.com") {
      //========================================gaida tailor start
      const {
        billNo,
        name,
        date,
        countryCode,
        phone,
        qty,
        amount,
        advance,
        amountType,
        status,
      } = req.body;
      if (!billNo) {
        return res.status(400).send({
          billNoError: "Bill-No is required",
        });
      } else if (!name) {
        return res.status(400).send({
          nameError: "Name is required",
        });
      } else if (!date) {
        return res.status(400).send({
          dateError: "Date is required",
        });
      } else if (!phone) {
        return res.status(400).send({
          phoneError: "Phone Number is required",
        });
      } else if (!amount) {
        return res.status(400).send({
          amountError: "Amount is required",
        });
      } else {
        let bookingObj;

        if (advance !== "" && amountType !== "") {
          bookingObj = new gaidaTailorBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            advance,
            amountType,
            status,
          });
          bookingObj.save();
        } else {
          bookingObj = new gaidaTailorBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            status,
          });
          bookingObj.save();
        }

        if (bookingObj) {
          console.log("booking information", bookingObj);
          return res.status(200).send({
            success: true,
            message: "Booking created successfully!",
            booking: bookingObj,
          });
        }
      }

      //===============================================gaida tailor end
    } else if (req.user.email === "algawani@gmail.com") {
      //===============================================al gawani start
      const {
        billNo,
        name,
        date,
        countryCode,
        phone,
        qty,
        amount,
        advance,
        amountType,
        status,
      } = req.body;
      if (!billNo) {
        return res.status(400).send({
          billNoError: "Bill-No is required",
        });
      } else if (!name) {
        return res.status(400).send({
          nameError: "Name is required",
        });
      } else if (!date) {
        return res.status(400).send({
          dateError: "Date is required",
        });
      } else if (!phone) {
        return res.status(400).send({
          phoneError: "Phone Number is required",
        });
      } else if (!amount) {
        return res.status(400).send({
          amountError: "Amount is required",
        });
      } else {
        let bookingObj;

        if (advance !== "" && amountType !== "") {
          bookingObj = new gaidaTailorBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            advance,
            amountType,
            status,
          });
          bookingObj.save();
        } else {
          bookingObj = new gaidaTailorBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            status,
          });
          bookingObj.save();
        }

        if (bookingObj) {
          console.log("booking information", bookingObj);
          return res.status(200).send({
            success: true,
            message: "Booking created successfully!",
            booking: bookingObj,
          });
        }
      }
      //================================================al gawani end
    } else if (req.user.email === "algaidamnasir@gmail.com") {
    } else if (req.user.shopName === "brocartailors@gmail.com") {
    } else if (req.user.shopName === "gawanimadam@gmail.com") {
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: true,
      message: "Error in Booking Insert Controller API ",
      error,
    });
  }
};

//===========================lookup
const bookingControllers = async (req, res) => {
  try {
    if (req.user.email === "naseemalsabah501@gmail.com") {
      //===================================naseem lookup start
      const booking = await naseemBooking.aggregate([
        {
          $lookup: {
            from: "deliveries",
            localField: "billNo",
            foreignField: "billNo",
            as: "deliveryDetails",
          },
        },
      ]);
      if (booking) {
        return res.status(200).send({
          success: true,
          message: "All records found",
          booking,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No records found",
        });
      }
      //============================lookup end
    } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    } else if (req.user.email === "gaidatailor@gmail.com") {
    } else if (req.user.email === "algawani@gmail.com") {
    } else if (req.user.email === "algaidamnasir@gmail.com") {
    } else if (req.user.shopName === "brocartailors@gmail.com") {
    } else if (req.user.shopName === "gawanimadam@gmail.com") {
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in booking API",
      error,
    });
  }
};
//================================================range info
const bookingRangeControllers = async (req, res) => {
  try {
    const { startDate, endDate, filterBooking } = req.body;

    let range;
    if (filterBooking === "") {
      range = await naseemBooking.find({
        date: { $gte: startDate, $lte: endDate },
      });
    } else {
      range = await naseemBooking.find({
        $and: [
          { date: { $gte: startDate, $lte: endDate } },
          { status: filterBooking },
        ],
      });
    }
    if (range) {
      return res.status(200).send({
        success: true,
        message: "Range wise records",
        range,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "No Rcords Found!",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in range API",
      error,
    });
  }
};
//==============================================booking delete controllers
const bookingDeleteControllers = async (req, res) => {
  try {
    const { id } = req.body;
    const deleteBooking = await naseemBooking.deleteOne({ _id: id });
    if (deleteBooking) {
      return res.status(200).send({
        success: true,
        message: "SuccessFully deleted",
        deleteBooking,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Something went wrong",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Delete API",
      error,
    });
  }
};

//====================================================update booking
const bookingUpdateControllers = async (req, res) => {
  try {
    const {
      id,
      billNo,
      name,
      countryCode,
      phone,
      date,
      qty,
      amount,
      advance,
      amountType,
      status,
    } = req.body;
    const updateBooking = await naseemBooking.findByIdAndUpdate(
      { _id: id },
      { billNo, name, countryCode, phone, date, qty, amount, status }
    );
    if (updateBooking) {
      return res.status(200).send({
        success: true,
        message: "Updated record successfully!",
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Couldn't Updated",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Delete API",
      error,
    });
  }
};

module.exports = {
  bookingControllers,
  bookingInsertControllers,
  bookingRangeControllers,
  bookingDeleteControllers,
  bookingUpdateControllers,
};
