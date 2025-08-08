const { hashPassword, comparePassword } = require("../helpers/authHelper");
const userModel = require("../models/userModels");
const JWT = require("jsonwebtoken");
//=====================================user signup

const signUp = async (req, res) => {
  try {
    const { name, phone, email, password, shopName } = req.body;
    if (!name) throw new Error("Name is required");
    if (!phone) throw new Error("Phone is required");
    if (!email) throw new Error("Email is required");
    if (!password) throw new Error("Password is required");
    if (!shopName) throw new Error("Shop Name is required");
    const _user = await userModel.findOne({ email });
    if (_user) {
      return res.status(200).send({
        success: false,
        message: "User already Exists",
      });
    }
    const hashPass = await hashPassword(password);
    const user = new userModel({
      name,
      phone,
      email,
      shopName,
      password: hashPass,
    });
    await user.save();
    if (user) {
      const { name, email, shopName } = user;
      return res.status(201).send({
        success: true,
        message: "User Registered Successfully",
        user: {
          name,
          email,
          shopName,
        },
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in User API",
      error,
    });
  }
};
//===================================user signin
const SignIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    // validation
    if (!email || !password) {
      return res.status(401).send({
        success: false,
        message: "Both fields are required",
      });
    }
    // check user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Invalid Credential",
      });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(400).send({
        success: false,
        message: "Invalid Credential",
      });
    } else {
      const token = JWT.sign(
        { _id: user._id, email: user.email, shopName: user.shopName },
        process.env.JWT_SECRETEKEY
      );
      const { name, email, shopName } = user;
      return res.status(200).send({
        success: true,
        messgae: "Login Success",
        user: {
          name: name,
          email: email,
          address: shopName,
        },
        token,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Signin API",
      error,
    });
  }
};
module.exports = { signUp, SignIn };
