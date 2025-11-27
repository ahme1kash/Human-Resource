const JWT = require("jsonwebtoken");
const { tokenBlacklist } = require("../controllers/authControllers");
const secret = process.env.JWT_SECRET;
const getUserMiddleware = (req, res, next) => {
  try {

    // get the token
    const token = req.cookies.token;

      // if missing token

      if (!token) {
          return res.status(401).send({
              success: false,
              message: "No authentication token found",
          });
      }
    if (tokenBlacklist.includes(token)) {
      return res.status(401).send({
        success: false,
        message:
          "User is Logged out, Try LogIn again to perform User Operations",
      });
    }
      console.log("TOKEN RECEIVED:", req.cookies.token);
    JWT.verify(token, secret, (err, decode) => {
      if (err) {
        return res.status(401).send({
          success: false,
          message: "Un-Authorized User/Expired token",
        });
      } else {
        req.user = decode;
        next();
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Please provide Auth Token",
      err,
    });
  }
};
module.exports = getUserMiddleware;
