const jwt = require("jsonwebtoken");

const authMiddleWare = (req, res, next) => {
  const auth = req.headers["authorization"];
  const token = auth.split(" ")[1];
  const decode = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decode;
  next();
};

module.exports = authMiddleWare;
