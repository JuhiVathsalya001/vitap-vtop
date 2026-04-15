const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const header = req.headers["authorization"];

  if (!header) {
    return res.json({ message: "No token, access denied" });
  }

  try {
    const token = header.split(" ")[1]; // ✅ FIX HERE

    const decoded = jwt.verify(token, "secretkey");
    req.user = decoded;

    next();
  } catch (err) {
    res.json({ message: "Invalid token" });
  }
};