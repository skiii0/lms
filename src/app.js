const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");

const authRoutes = require("./routes/auth.routes");
const pageRoutes = require("./routes/page.routes");
const courseRoutes = require("./routes/course.routes");


const app = express();

app.set("view engine", "ejs");
app.set("views", "src/views");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use(
  session({
    secret: "lmssecret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(flash());

app.use((req, res, next) => {
  res.locals.error = req.flash("error");
  res.locals.success = req.flash("success");
  next();
});

app.use(express.static("src/public"));

app.use("/", pageRoutes);
app.use("/auth", authRoutes);
app.use("/courses", courseRoutes);

module.exports = app;
