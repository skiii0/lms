const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    if (!req.cookies || !req.cookies.token) {
      return res.redirect("/");
    }

    const token = req.cookies.token;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.redirect("/");
  }
};

module.exports = auth;
