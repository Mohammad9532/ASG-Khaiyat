const {
  naseemExpense,
  galaxyZakhirExpense,
  gaidaTailorExpense,
  gawaniExpense,
  gaidaMnasirExpense,
  brocarTailorsExpense,
  gawaniMadamExpense,
  slashBoutiqueExpense,
  azmiEmbroideredExpense,
  alBariekLamaaExpense,
  galaxyBranchExpense,
  alGaidaMadamExpense,
} = require("../models/expenseModels");
const createExpenseControllers = async (req, res) => {
  let createExpense;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    createExpense = naseemExpense;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    createExpense = galaxyZakhirExpense;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    createExpense = gaidaTailorExpense;
  } else if (req.user.email === "algawani@gmail.com") {
    createExpense = gawaniExpense;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    createExpense = gaidaMnasirExpense;
  } else if (req.user.email === "brocartailors@gmail.com") {
    createExpense = brocarTailorsExpense;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    createExpense = gawaniMadamExpense;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    createExpense = alBariekLamaaExpense;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    createExpense = azmiEmbroideredExpense;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    createExpense = slashBoutiqueExpense;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    createExpense = galaxyBranchExpense;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    createExpense = alGaidaMadamExpense;
  }

  try {
    const { amount, date, dept, cat, name, remarks } = req.body;
    if ((!amount, !date, !dept, !cat, !name)) {
      return res.status(400).send({
        success: false,
        message: "All Fileds are required",
      });
    }
    if (remarks === "") {
      const expense = new createExpense({
        amount,
        date,
        dept,
        cat,
        name,
      });
      await expense.save();
      if (expense) {
        return res.status(200).send({
          success: true,
          message: "Expense Created Successfully",
        });
      }
    } else {
      const expense = new createExpense({
        amount,
        date,
        dept,
        cat,
        name,
        remarks,
      });
      await expense.save();
      if (expense) {
        return res.status(200).send({
          success: true,
          message: "Expense Created Successfully",
        });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Create Expense API",
    });
  }
};

//================================================last date records
const lastDateExpenseRecords = async (req, res) => {
  let lastDateExpense;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    lastDateExpense = naseemExpense;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    lastDateExpense = galaxyZakhirExpense;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    lastDateExpense = gaidaTailorExpense;
  } else if (req.user.email === "algawani@gmail.com") {
    lastDateExpense = gawaniExpense;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    lastDateExpense = gaidaMnasirExpense;
  } else if (req.user.email === "brocartailors@gmail.com") {
    lastDateExpense = brocarTailorsExpense;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    lastDateExpense = gawaniMadamExpense;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    lastDateExpense = alBariekLamaaExpense;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    lastDateExpense = azmiEmbroideredExpense;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    lastDateExpense = slashBoutiqueExpense;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    lastDateExpense = galaxyBranchExpense;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    lastDateExpense = alGaidaMadamExpense;
  }
  try {
    const lastRecords = await lastDateExpense
      .findOne({})
      .sort({ createdAt: -1 });
    const lastDateRecords = await lastDateExpense
      .find({
        date: lastRecords.date,
      })
      .sort({ createdAt: -1 });
    if (lastDateRecords) {
      return res.status(200).send({
        success: true,
        message: "Records fetch",
        lastDateRecords,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Something went wrong",
      });
    }
  } catch (error) {}
};

//===================================================fetch records
const allRecordsExpenseController = async (req, res) => {
  try {
    if (req.user.email === "naseemalsabah501@gmail.com") {
      //====================================naseem start

      const records = await naseemExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }

      //=================================naseem end
    } else if (req.user.email === "galaxy.zakhir@gmail.com") {
      //=============================galaxy start
      const records = await galaxyZakhirExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //=======================galaxy end
    }
    //=============================al gaida madam
    else if (req.user.email === "algaidamadam@gmail.com") {
      //=============================galaxy start
      const records = await alGaidaMadamExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //=======================al gaida madam end
    }
    if (req.user.email === "gaidatailor@gmail.com") {
      //=================================gaida start
      const records = await gaidaTailorExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================gaida end
    }

    if (req.user.email === "algawani@gmail.com") {
      //=================================gawani start
      const records = await gawaniExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================gawani end
    } else if (req.user.email === "algaidamnasir@gmail.com") {
      //=================================gaida manasir
      const records = await gaidaMnasirExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================gaida mnasir end
    } else if (req.user.email === "brocartailors@gmail.com") {
      //=================================brocar manasir start
      const records = await brocarTailorsExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================gaida mnasir end
    } else if (req.user.email === "gawanimadam@gmail.com") {
      //=================================gawani madam start
      const records = await gawaniMadamExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================gawani madam end
    } else if (req.user.email === "albarieklamaa@gmail.com") {
      //=================================al bariek start
      const records = await alBariekLamaaExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================al bareik end
    } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
      //=================================azmi embrodered start
      const records = await azmiEmbroideredExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================azmi embrodered
    } else if (req.user.email === "slashboutique111@gmail.com") {
      //=================================slash boutique start
      const records = await slashBoutiqueExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================slash boutique end
    } else if (req.user.email === "galaxytailor27@gmail.com") {
      //=================================slash boutique start
      const records = await galaxyBranchExpense.find();
      if (records) {
        return res.status(200).send({
          success: true,
          message: "Successfully records fetched",
          records,
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "No Records found",
        });
      }
      //===========================slash boutique end
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in All Records Expense API",
    });
  }
};

//======================================range expense
const rangeExpenseControllers = async (req, res) => {
  let filterExpense;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    filterExpense = naseemExpense;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    filterExpense = galaxyZakhirExpense;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    filterExpense = gaidaTailorExpense;
  } else if (req.user.email === "algawani@gmail.com") {
    filterExpense = gawaniExpense;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    filterExpense = gaidaMnasirExpense;
  } else if (req.user.email === "brocartailors@gmail.com") {
    filterExpense = brocarTailorsExpense;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    filterExpense = gawaniMadamExpense;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    filterExpense = alBariekLamaaExpense;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    filterExpense = azmiEmbroideredExpense;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    filterExpense = slashBoutiqueExpense;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    filterExpense = galaxyBranchExpense;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    filterExpense = alGaidaMadamExpense;
  }
  try {
    const { startDate, endDate, dept, name } = req.body;
    let expenseRange;
    if (dept === "" && name === "") {
      expenseRange = await filterExpense.find({
        date: { $gte: startDate, $lte: endDate },
      });
    } else if (dept !== "" && name === "") {
      expenseRange = await filterExpense.find({
        $and: [{ date: { $gte: startDate, $lte: endDate } }, { dept }],
      });
    } else if (dept === "" && name !== "") {
      expenseRange = await filterExpense.find({
        $and: [{ date: { $gte: startDate, $lte: endDate } }, { name }],
      });
    } else {
      expenseRange = await filterExpense.find({
        $and: [
          { date: { $gte: startDate, $lte: endDate } },
          { name },
          { dept },
        ],
      });
    }
    if (expenseRange) {
      return res.status(200).send({
        success: true,
        message: "Filter Expense data",
        expenseRange,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Not found records!",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Range Expense API",
    });
  }
};
//====================================delete expense

const deleteExpenseControllers = async (req, res) => {
  let deleteExpense;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    deleteExpense = naseemExpense;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    deleteExpense = galaxyZakhirExpense;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    deleteExpense = gaidaTailorExpense;
  } else if (req.user.email === "algawani@gmail.com") {
    deleteExpense = gawaniExpense;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    deleteExpense = gaidaMnasirExpense;
  } else if (req.user.email === "brocartailors@gmail.com") {
    deleteExpense = brocarTailorsExpense;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    deleteExpense = gawaniMadamExpense;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    deleteExpense = alBariekLamaaExpense;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    deleteExpense = azmiEmbroideredExpense;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    deleteExpense = slashBoutiqueExpense;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    deleteExpense = galaxyBranchExpense;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    deleteExpense = alGaidaMadamExpense;
  }
  try {
    const { id } = req.body;
    const deletesExpense = await deleteExpense.findByIdAndDelete({ _id: id });
    if (deletesExpense) {
      return res.status(200).send({
        success: true,
        message: "Successfully Deleted!",
      });
    } else {
      return res.status(400).send({
        success: true,
        message: "Something went wrong",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Delete Expense API",
    });
  }
};

//==============================update expense

const updateExpenseControllers = async (req, res) => {
  let updatesExpense;
  if (req.user.email === "naseemalsabah501@gmail.com") {
    updatesExpense = naseemExpense;
  } else if (req.user.email === "galaxy.zakhir@gmail.com") {
    updatesExpense = galaxyZakhirExpense;
  } else if (req.user.email === "gaidatailor@gmail.com") {
    updatesExpense = gaidaTailorExpense;
  } else if (req.user.email === "algawani@gmail.com") {
    updatesExpense = gawaniExpense;
  } else if (req.user.email === "algaidamnasir@gmail.com") {
    updatesExpense = gaidaMnasirExpense;
  } else if (req.user.email === "brocartailors@gmail.com") {
    updatesExpense = brocarTailorsExpense;
  } else if (req.user.email === "gawanimadam@gmail.com") {
    updatesExpense = gawaniMadamExpense;
  } else if (req.user.email === "albarieklamaa@gmail.com") {
    updatesExpense = alBariekLamaaExpense;
  } else if (req.user.email === "azmiembroideredtextile@gmail.com") {
    updatesExpense = azmiEmbroideredExpense;
  } else if (req.user.email === "slashboutique111@gmail.com") {
    updatesExpense = slashBoutiqueExpense;
  } else if (req.user.email === "galaxytailor27@gmail.com") {
    updatesExpense = galaxyBranchExpense;
  } else if (req.user.email === "algaidamadam@gmail.com") {
    updatesExpense = alGaidaMadamExpense;
  }
  try {
    const { id, amount, date, dept, cat, name, remarks } = req.body;

    let updateExpense;
    const update = await updatesExpense.findById({ _id: id });
    if (update?.noOfUpdates === 1) {
      return res.status(400).send({
        success: false,
        message: `Already Updated ${name.toUpperCase()}`,
      });
    } else {
      if (remarks === "") {
        updateExpense = await updatesExpense.findByIdAndUpdate(
          { _id: id },
          { amount, date, dept, cat, name, noOfUpdates: 1 }
        );
      } else {
        updateExpense = await updatesExpense.findByIdAndUpdate(
          { _id: id },
          { amount, date, dept, cat, name, noOfUpdates: 1, remarks }
        );
      }
      if (updateExpense) {
        return res.status(200).send({
          success: true,
          message: "Successfully Updated!",
        });
      } else {
        return res.status(400).send({
          success: false,
          message: "Could not updated!",
        });
      }
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Update Expense API",
    });
  }
};

module.exports = {
  createExpenseControllers,
  rangeExpenseControllers,
  deleteExpenseControllers,
  updateExpenseControllers,
  allRecordsExpenseController,
  lastDateExpenseRecords,
};
