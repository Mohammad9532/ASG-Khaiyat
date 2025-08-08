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
const deliveryControllers = async (req, res) => {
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
    const { billNo, date, qty, amount, amountType, remarks } = req.body;
    const deliveryObj = new createDelivery({
      billNo,
      date,
      qty,
      amount,
      amountType,
    });
    if (remarks !== "") {
      deliveryObj.remarks = remarks;
    }
    const delivery = deliveryObj.save();
    if (delivery) {
      return res.status(200).send({
        success: true,
        message: "Successfully Delivered",
        delivery,
      });
    } else {
      return res.status(401).send({
        success: false,
        message: "Something went wrong",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: true,
      message: "Error in Delivery Controllers API",
      error,
    });
  }
};
//===================================================last delvery records
const lastDateDeliveryRecords = async (req, res) => {
  let lastDateDeliveryInfo;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    lastDateDeliveryInfo = naseemDelivery;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    lastDateDeliveryInfo = galaxyZakhirDelivery;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    lastDateDeliveryInfo = gaidaTailorDelivery;
  } else if (req.user.email === "algawani@gmail.com") {
    lastDateDeliveryInfo = gawaniDelivery;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    lastDateDeliveryInfo = gaidaMnasirDelivery;
  } else if (req.user.email === "brocartailors@gmail.com") {
    lastDateDeliveryInfo = brocarTailorsDelivery;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    lastDateDeliveryInfo = gawaniMadamDelivery;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    lastDateDeliveryInfo = alBariekLamaaDelivery;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    lastDateDeliveryInfo = azmiEmbroideredDelivery;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    lastDateDeliveryInfo = slashBoutiqueDelivery;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    lastDateDeliveryInfo = galaxyBranchDelivery;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    lastDateDeliveryInfo = alGaidaMadamDelivery;
  }
  try {
    const lastRecords = await lastDateDeliveryInfo
      .findOne({})
      .sort({ createdAt: -1 });
    const lastDateRecords = await lastDateDeliveryInfo
      .find({
        date: lastRecords?.date,
      })
      .sort({ createdAt: -1 });
    if (lastDateRecords) {
      return res.status(200).send({
        success: true,
        message: "Last date delivery records",
        lastDateRecords,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Somwthing went wrong",
      });
    }
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Error in last date Records Fetch API",
    });
  }
};

//========================================================filter delivery
const deliveryFilterControllers = async (req, res) => {
  let filterDelivery;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    filterDelivery = naseemDelivery;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    filterDelivery = galaxyZakhirDelivery;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    filterDelivery = gaidaTailorDelivery;
  } else if (req.user.email === "algawani@gmail.com") {
    filterDelivery = gawaniDelivery;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    filterDelivery = gaidaMnasirDelivery;
  } else if (req.user.email === "brocartailors@gmail.com") {
    filterDelivery = brocarTailorsDelivery;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    filterDelivery = gawaniMadamDelivery;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    filterDelivery = alBariekLamaaDelivery;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    filterDelivery = azmiEmbroideredDelivery;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    filterDelivery = slashBoutiqueDelivery;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    filterDelivery = galaxyBranchDelivery;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    filterDelivery = alGaidaMadamDelivery;
  }
  try {
const { startDate, endDate, amountType, startBillNo, endBillNo } = req.body;
    let rangeDelivery;
    if (amountType === "") {
      if (startBillNo !== "" && endBillNo !== "") {
        rangeDelivery = await filterDelivery.find({
          date: { $gte: startDate, $lte: endDate },

          billNo: { $gte: startBillNo, $lte: endBillNo },
        });
      } else {
        rangeDelivery = await filterDelivery.find({
          date: { $gte: startDate, $lte: endDate },
        });
      }
    } else {
      if (startBillNo !== "" && endBillNo !== "") {
        rangeDelivery = await filterDelivery.find({
          date: { $gte: startDate, $lte: endDate },

          billNo: { $gte: startBillNo, $lte: endBillNo },
          amountType,
        });
      } else {
        rangeDelivery = await filterDelivery.find({
          date: { $gte: startDate, $lte: endDate },
          amountType,
        });
      }
    }

    if (rangeDelivery) {
      return res.status(200).send({
        success: true,
        message: "Success records fethched",
        rangeDelivery,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Something went wrong",
      });
    }    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Filter delivery API",
    });
  }
};
//======================================================delete
const deliveryDeleteControllers = async (req, res) => {
  let deleteDelivery;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    deleteDelivery = naseemDelivery;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    deleteDelivery = galaxyZakhirDelivery;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    deleteDelivery = gaidaTailorDelivery;
  } else if (req.user.email === "algawani@gmail.com") {
    deleteDelivery = gawaniDelivery;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    deleteDelivery = gaidaMnasirDelivery;
  } else if (req.user.email === "brocartailors@gmail.com") {
    deleteDelivery = brocarTailorsDelivery;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    deleteDelivery = gawaniMadamDelivery;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    deleteDelivery = alBariekLamaaDelivery;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    deleteDelivery = azmiEmbroideredDelivery;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    deleteDelivery = slashBoutiqueDelivery;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    deleteDelivery = galaxyBranchDelivery;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    deleteDelivery = alGaidaMadamDelivery;
  }
  try {
    const { id } = req.body;
    const deletesDelivery = await deleteDelivery.deleteOne({ _id: id });
    if (deletesDelivery) {
      return res.status(200).send({
        success: true,
        message: "Successfully deleted!",
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Could not deleted",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in Delete delivery API",
    });
  }
};
//=====================================================update delivery
const deliveryUpdateControllers = async (req, res) => {
  let updateDelivery;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    updateDelivery = naseemDelivery;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    updateDelivery = galaxyZakhirDelivery;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    updateDelivery = gaidaTailorDelivery;
  } else if (req.user.email === "algawani@gmail.com") {
    updateDelivery = gawaniDelivery;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    updateDelivery = gaidaMnasirDelivery;
  } else if (req.user.email === "brocartailors@gmail.com") {
    updateDelivery = brocarTailorsDelivery;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    updateDelivery = gawaniMadamDelivery;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    updateDelivery = alBariekLamaaDelivery;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    updateDelivery = azmiEmbroideredDelivery;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    updateDelivery = slashBoutiqueDelivery;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    updateDelivery = galaxyBranchDelivery;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    updateDelivery = alGaidaMadamDelivery;
  }
  try {
    const { id, billNo, amount, date, amountType } = req.body;
    const updates = await updateDelivery.findById({ _id: id });
    if (updates?.noOfUpdates === 1) {
      return res.status(400).send({
        success: false,
        message: `Already Updated ${billNo}`,
      });
    } else {
      const updatesDelivery = await updateDelivery.updateOne(
        { _id: id },
        { billNo, amount, date, noOfUpdates: 1, amountType }
      );
      if (updatesDelivery) {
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
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in update delivery API",
    });
  }
};
module.exports = {
  deliveryControllers,
  deliveryFilterControllers,
  deliveryDeleteControllers,
  deliveryUpdateControllers,
  lastDateDeliveryRecords,
};
