const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
  createCoursePage,
  createCourse,
  enrollCourse,
} = require("../controllers/course.controller");

router.get("/new", auth, createCoursePage);
router.post("/new", auth, createCourse);
router.post("/:id/enroll", auth, enrollCourse);


module.exports = router;
