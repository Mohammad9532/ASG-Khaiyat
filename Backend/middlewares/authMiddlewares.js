const jwt = require("jsonwebtoken");
const userAuthentication = async (req, res, next) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRETEKEY, (err, decode) => {
      if (err) {
        return res.status(401).send({
          success: false,
          message: "Auth failed",
          err,
        });
      } else {
        req.user = decode;

        next();
      }
    });
    //const token = jwt.verify(token, process.env.JWT_SECRETE)
    // if (!decode) {
    //   res.status(401).send({
    //     success: false,
    //     message: "Auth failed",
    //   });
    // } else {
    //   req.body.userId = decode.UserId;
    //   next();
    // }
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Authentication API Failed",
    });
  }
};
module.exports = { userAuthentication };
