const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
const userRoutes = require("./routes/userRoutes");
const roomRoutes = require("./routes/roomRoutes");
const session = require("express-session");
const passport = require("passport");
const compression = require("compression");
const cors = require("cors");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(compression());

// session
app.use(
  session({
    secret: "roomsyncsecret",
    resave: false,
    saveUninitialized: false,
  })
);

// passport init
app.use(passport.initialize());
app.use(passport.session());

// passport config
require("./config/passport");

// routes
app.use("/auth", require("./routes/auth"));
app.use("/api/users", userRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", require("./routes/bookingRoutes"));

module.exports = app; // ✅ VERY IMPORTANT