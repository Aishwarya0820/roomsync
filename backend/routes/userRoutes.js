/*const express = require("express")
const router = express.Router()

router.get("/", (req, res) => {
   res.json({ message: "User Route Working" })
})

module.exports = router*/

const express = require("express");
const router = express.Router();


const { signup, login } = require("../controllers/authController");
const { getWatchlist, addToWatchlist, removeFromWatchlist } = require("../controllers/userController");
const protect = require("../middleware/auth");

router.post("/signup", signup);
router.post("/login", login);

// Watchlist Routes
router.get("/watchlist", protect, getWatchlist);
router.post("/watchlist/add/:roomId", protect, addToWatchlist);
router.delete("/watchlist/remove/:roomId", protect, removeFromWatchlist);

module.exports = router;