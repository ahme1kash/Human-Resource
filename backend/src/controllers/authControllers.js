const { User, Organisation } = require("../models/index");
const tokenBlacklist = [];
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;
const logAction = require("../utils/logAction");
const registerUser = async (req, res) => {
  try {
    const { org_name, admin_name, email, password } = req.body;
    console.log(org_name, admin_name, email, password);
    const existing = await User.findOne({
      where: {
        email: req.body.email,
      },
    });
    if (existing) {
      return res.status(500).send({
        success: false,
        message: "Email is Already Registered",
      });
    }
    if (!org_name || !admin_name || !email || !password) {
      console.log("22", org_name, admin_name, email, password);
      return res.status(500).send({
        success: false,
        message: "All fields are required",
        user_info: req.body,
      });
    }
    if (password.length >= 10) {
      const hashedPassword = await bcrypt.hash(password, 12); // 12 rounds of hashing per password
      const organisation = await Organisation.create({ org_name: org_name });
      const user = await User.create({
        admin_name,
        email,
        password: hashedPassword,
        organisation_id: organisation.id,
      });
      user.password = undefined;
      await logAction(user.organisation_id, user.id, "User Registered", {
        email,
        admin_name,
        org_name,
      });
      return res.status(201).send({
        success: true,
        message: "New User Registered Successfully",
        user,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Password must be at least 10 characters",
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Error in register api",
      err,
    });
  }
};
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Request is", email, password);
    // validation
    //Login value(s) missing.
    if (!email || !password) {
      return res.status(500).send({
        success: false,
        message: "Both Email and Password are required for Secure LogIn.",
      });
    }

    //checkUSer

    const user = await User.findOne({
      where: {
        email: req.body.email,
      },
    });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Invalid Credentials",
      });
    }
    else{
        console.log("92",User)
    }
    // check Password if User Matches with DB record
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send({
        success: false,
        message: "Invalid  Credentials",
      });
    }
    // Generate token generation if both matched!!

    //* USER Found Successfully
    if (isMatch && user.email === email) {
        console.log("Matched")
      const payload = {
        id: user.id,
        admin_name: user.admin_name,
        email: user.email,
        organisation_id: user.organisation_id,
      };
      const token = JWT.sign(payload, secret, {
        expiresIn: "7d",
      });
      /*
      hiding the password from the server response of user
      Preventing the password to be sent in any case even if whole user object
       is sent as response in future
       */
      user.password = undefined;

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,            // because you're on http://localhost
            sameSite: "none",         // REQUIRED for cross-origin cookies
        });

        // await logAction(user.organisation_id, user.id, "User SignIn", { email });
        return res.status(200).send({
        success: true,
        message: "Secured Login Successful🔥",
        user,
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Error in LogIn api",
      err,
    });
  }
};
const logoutUser = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).send({ message: "Already logged out" });
    }
    res.clearCookie("token");
    tokenBlacklist.push(token);

    // await logAction(
    //   req.user.organisation_id,
    //   req.user.id,
    //   "User Logged Out",
    //   {},
    // );
    return res.status(200).send({ message: "User Logged out successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Error in Logout api, Internal Server Error",
    });
  }
};
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  tokenBlacklist,
};
