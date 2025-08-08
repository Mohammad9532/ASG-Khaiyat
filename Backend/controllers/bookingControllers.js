const {
  naseemBooking,
  galaxyzakhirBooking,
  gaidaTailorBooking,
  gawaniBooking,
  gaidaMnasirBooking,
  brocarTailorsBooking,
  gawaniMadamBooking,
  slashBoutiqueBooking,
  azmiEmbroideredBooking,
  alBariekLamaaBooking,
  galaxyBranchBooking,
  alGaidaMadamBooking,
} = require("../models/bookingModels");
const {
  naseemDelivery,
  galaxyZakhirDelivery,
  gaidaTailorDelivery,
  gawaniDelivery,
  gawaniMadamDelivery,
  brocarTailorsDelivery,
  gaidaMnasirDelivery,
  slashBoutiqueDelivery,
  azmiEmbroideredDelivery,
  alBariekLamaaDelivery,
  galaxyBranchDelivery,
  alGaidaMadamDelivery,
} = require("../models/deliveryModels");

const bookingInsertControllers = async (req, res) => {
  //====================================================================naseema al sabah
  let CreateBooking;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    CreateBooking = naseemBooking;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    CreateBooking = galaxyzakhirBooking;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    CreateBooking = gaidaTailorBooking;
  } else if (req.user.email === "algawani@gmail.com") {
    CreateBooking = gawaniBooking;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    CreateBooking = gaidaMnasirBooking;
  } else if (req.user.email === "brocartailors@gmail.com") {
    CreateBooking = brocarTailorsBooking;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    CreateBooking = gawaniMadamBooking;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    CreateBooking = alBariekLamaaBooking;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    CreateBooking = azmiEmbroideredBooking;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    CreateBooking = slashBoutiqueBooking;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    CreateBooking = galaxyBranchBooking;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    CreateBooking = alGaidaMadamBooking;
  }
  //====================================delivery
  let createDelivery;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    createDelivery = naseemDelivery;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    createDelivery = galaxyZakhirDelivery;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    createDelivery = gaidaTailorDelivery;
  } else if (req.user.email === "algawani@gmail.com") {
    createDelivery = gawaniDelivery;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    createDelivery = gaidaMnasirDelivery;
  } else if (req.user.email === "brocartailors@gmail.com") {
    createDelivery = brocarTailorsDelivery;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    createDelivery = gawaniMadamDelivery;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    createDelivery = alBariekLamaaDelivery;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    createDelivery = azmiEmbroideredDelivery;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    createDelivery = slashBoutiqueDelivery;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    createDelivery = galaxyBranchDelivery;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    createDelivery = alGaidaMadamDelivery;
  }

  try {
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
      const bookingExists = await CreateBooking.findOne({ billNo });
      if (bookingExists) {
        return res.status(400).send({
          success: false,
          message: "Bill No Already Exists",
        });
      } else {
        let bookingObj;

        if (advance !== "" && amountType !== "") {
          bookingObj = new CreateBooking({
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
          await bookingObj.save();
        } else {
          bookingObj = new CreateBooking({
            billNo,
            name,
            date,
            countryCode,
            phone,
            qty,
            amount,
            status,
          });
          await bookingObj.save();
        }

        if (bookingObj) {
          if (status === "ready-made") {
            let deliveryObj = new createDelivery({
              billNo,
              date,
              amount,
              amountType,
            });
            await deliveryObj.save();
          }
          return res.status(200).send({
            success: true,
            message: "Booking created successfully!",
            booking: bookingObj,
          });
        }
      }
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

//===========================================last records
const fetchLastDateRecords = async (req, res) => {
  let lastDateRecords;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    lastDateRecords = naseemBooking;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    lastDateRecords = galaxyzakhirBooking;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    lastDateRecords = gaidaTailorBooking;
  } else if (req.user.email === "algawani@gmail.com") {
    lastDateRecords = gawaniBooking;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    lastDateRecords = gaidaMnasirBooking;
  } else if (req.user.email === "brocartailors@gmail.com") {
    lastDateRecords = brocarTailorsBooking;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    lastDateRecords = gawaniMadamBooking;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    lastDateRecords = alBariekLamaaBooking;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    lastDateRecords = azmiEmbroideredBooking;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    lastDateRecords = slashBoutiqueBooking;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    lastDateRecords = galaxyBranchBooking;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    lastDateRecords = alGaidaMadamBooking;
  }
  try {
    const lastRecords = await lastDateRecords.findOne().sort({ createdAt: -1 });

    const findLastDateRecords = await lastDateRecords
      .find({
        date: lastRecords?.date,
      })
      .sort({ createdAt: -1 });
    if (findLastDateRecords) {
      return res.status(200).send({
        success: true,
        message: "last Date records",
        findLastDateRecords,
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
      message: "Error in last date records api",
    });
  }
};

//===========================lookup
const bookingControllers = async (req, res) => {
  try {
    if (req.user.email === "naseemalsabah501@gmail.com") {
      //=====================================naseem start
      const booking = await naseemBooking.aggregate([
        {
          $lookup: {
            from: "naseemdeliveries",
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

      //======================================nassem end
    } else if (req.user.email === "algaidamadam@gmail.com") {
      //=============================================al gaida madam start
      const booking = await alGaidaMadamBooking.aggregate([
        {
          $lookup: {
            from: "algaidamadamdeliveries",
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
      //============================al gaida madam end
    } else if (req.user.email === "galaxy.zakhir@gmail.com") {
      //=============================================galaxy zakhir
      const booking = await galaxyzakhirBooking.aggregate([
        {
          $lookup: {
            from: "galaxyzakhirdeliveries",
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
      //============================galaxy end
    } else if (req.user.email === "gaidatailor@gmail.com") {
      //==================================================gaida start
      const booking = await gaidaTailorBooking.aggregate([
        {
          $lookup: {
            from: "gaidatailordeliveries",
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
      //==============================================gaida end
    } else if (req.user.email === "algawani@gmail.com") {
      //==================================================al gawani start
      const booking = await gawaniBooking.aggregate([
        {
          $lookup: {
            from: "staralgawanideliveries",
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
      //==============================================gawani end
    } else if (req.user.email === "algaidamnasir@gmail.com") {
      //==================================================gaida mnasir start
      const booking = await gaidaMnasirBooking.aggregate([
        {
          $lookup: {
            from: "gaidamnasirdeliveries",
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
      //==============================================gaida mnasir end
    } else if (req.user.email === "brocartailors@gmail.com") {
      //==================================================brocar start
      const booking = await brocarTailorsBooking.aggregate([
        {
          $lookup: {
            from: "brocarstailorsdeliveries",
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
      //==============================================brocar end
    } else if (req.user.email === "gawanimadam@gmail.com") {
      //==================================================gawani madam
      const booking = await gawaniMadamBooking.aggregate([
        {
          $lookup: {
            from: "gawanimadamdeliveries",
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
      //==============================================gawani madam end
    } else if (req.user.email === "slashboutique111@gmail.com") {
      //=======================================================slash boutique start
      const booking = await slashBoutiqueBooking.aggregate([
        {
          $lookup: {
            from: "slashboutiquedeliveries",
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
      //==============================================slash boutique end
    } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
      //=======================================================azmi embroidered start
      const booking = await azmiEmbroideredBooking.aggregate([
        {
          $lookup: {
            from: "azmiembroidereddeliveries",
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
      //==============================================azmi embroidered end
    } else if (req.user.email === "albarieklamaa@gmail.com") {
      //=======================================================al bareik lamaa start
      const booking = await alBariekLamaaBooking.aggregate([
        {
          $lookup: {
            from: "albarieklamaadeliveries",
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
    }
    //==============================================al bareek lamaa end
    else if (req.user.email === "galaxytailor27@gmail.com") {
      //=======================================================al bareik lamaa start
      const booking = await galaxyBranchBooking.aggregate([
        {
          $lookup: {
            from: "galaxybranchdeliveries",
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
    }
    //==============================================al bareek lamaa end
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
  let RangeBooking;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    RangeBooking = naseemBooking;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    RangeBooking = galaxyzakhirBooking;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    RangeBooking = gaidaTailorBooking;
  } else if (req.user.email === "algawani@gmail.com") {
    RangeBooking = gawaniBooking;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    RangeBooking = gaidaMnasirBooking;
  } else if (req.user.email === "brocartailors@gmail.com") {
    RangeBooking = brocarTailorsBooking;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    RangeBooking = gawaniMadamBooking;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    RangeBooking = alBariekLamaaBooking;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    RangeBooking = azmiEmbroideredBooking;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    RangeBooking = slashBoutiqueBooking;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    RangeBooking = galaxyBranchBooking;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    RangeBooking = alGaidaMadamBooking;
  }
  try {
    const { startDate, endDate, filterBooking } = req.body;

    let range;
    if (filterBooking === "") {
      range = await RangeBooking.find({
        date: { $gte: startDate, $lte: endDate },
      });
    } else {
      range = await RangeBooking.find({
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
  let DeleteBooking;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    DeleteBooking = naseemBooking;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    DeleteBooking = galaxyzakhirBooking;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    DeleteBooking = gaidaTailorBooking;
  } else if (req.user.email === "algawani@gmail.com") {
    DeleteBooking = gawaniBooking;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    DeleteBooking = gaidaMnasirBooking;
  } else if (req.user.email === "brocartailors@gmail.com") {
    DeleteBooking = brocarTailorsBooking;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    DeleteBooking = gawaniMadamBooking;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    DeleteBooking = alBariekLamaaBooking;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    DeleteBooking = azmiEmbroideredBooking;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    DeleteBooking = slashBoutiqueBooking;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    DeleteBooking = galaxyBranchBooking;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    DeleteBooking = alGaidaMadamBooking;
  }
  try {
    const { id } = req.body;
    const deleteBooking = await DeleteBooking.deleteOne({ _id: id });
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
  let UpdateBooking;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    UpdateBooking = naseemBooking;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    UpdateBooking = galaxyzakhirBooking;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    UpdateBooking = gaidaTailorBooking;
  } else if (req.user.email === "algawani@gmail.com") {
    UpdateBooking = gawaniBooking;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    UpdateBooking = gaidaMnasirBooking;
  } else if (req.user.email === "brocartailors@gmail.com") {
    UpdateBooking = brocarTailorsBooking;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    UpdateBooking = gawaniMadamBooking;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    UpdateBooking = alBariekLamaaBooking;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    UpdateBooking = azmiEmbroideredBooking;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    UpdateBooking = slashBoutiqueBooking;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    UpdateBooking = galaxyBranchBooking;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    UpdateBooking = alGaidaMadamBooking;
  }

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
    const noOfUpdates = await UpdateBooking.findOne({ billNo });
    if (noOfUpdates?.noOfUpdates === 1) {
      return res.status(400).send({
        success: false,
        message: `Already Updated ${billNo}`,
      });
    } else {
      const updateBooking = await UpdateBooking.findOneAndUpdate(
        { billNo: billNo },
        {
          $set: {
            billNo,
            name,
            countryCode,
            phone,
            date,
            qty,
            amount,
            noOfUpdates: 1,
            status,
          },
        }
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
  fetchLastDateRecords,
};
