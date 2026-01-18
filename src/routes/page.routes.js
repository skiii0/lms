const express = require("express");
const auth = require("../middlewares/auth.middleware");
const { loginPage, registerPage, dashboardPage } = require("../controllers/page.controller");

const router = express.Router();

router.get("/", loginPage);
router.get("/register", registerPage);
router.get("/dashboard", auth, dashboardPage);

module.exports = router;
