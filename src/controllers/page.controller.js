const Course = require("../models/course.model");

const loginPage = (req, res) => {
  res.render("login");
};

const registerPage = (req, res) => {
  res.render("register");
};


const dashboardPage = async (req, res) => {
  try {
    let courses = [];

    if (req.user.role === "teacher") {
      // Teacher sees only their courses
      courses = await Course.find({ teacher: req.user.id }).populate("students");

    } else {
      // Student sees all courses
      courses = await Course.find().populate("students");
    }

    res.render("dashboard", {
      user: req.user,
      courses,
    });
  } catch (error) {
    console.error(error);
    req.flash("error", "Failed to load courses");
    res.redirect("/");
  }
};

module.exports = { loginPage, registerPage, dashboardPage };
