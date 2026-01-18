const Course = require("../models/course.model");

const createCoursePage = (req, res) => {
  if (req.user.role !== "teacher") {
    req.flash("error", "Access denied");
    return res.redirect("/dashboard");
  }

  res.render("create-course");
};

const createCourse = async (req, res) => {
  try {
    if (req.user.role !== "teacher") {
      req.flash("error", "Only teachers can create courses");
      return res.redirect("/dashboard");
    }

    const { title, description } = req.body;

    await Course.create({
      title,
      description,
      teacher: req.user.id,
    });

    req.flash("success", "Course created successfully");
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    req.flash("error", "Course creation failed");
    res.redirect("/dashboard");
  }
};

const enrollCourse = async (req, res) => {
  try {
    // Only students can enroll
    if (req.user.role !== "student") {
      req.flash("error", "Only students can enroll");
      return res.redirect("/dashboard");
    }

    const courseId = req.params.id;

    const course = await Course.findById(courseId);
    if (!course) {
      req.flash("error", "Course not found");
      return res.redirect("/dashboard");
    }

    // Prevent duplicate enrollment
    if (course.students.includes(req.user.id)) {
      req.flash("error", "You are already enrolled");
      return res.redirect("/dashboard");
    }

    course.students.push(req.user.id);
    await course.save();

    req.flash("success", "Enrolled successfully");
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    req.flash("error", "Enrollment failed");
    res.redirect("/dashboard");
  }
};


module.exports = { createCoursePage, createCourse, enrollCourse };
