const express = require("express");
const router = express.Router();
const protect = require("../middleware/Auth")

const {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom
} = require("../controllers/roomController");

router.post("/", protect, createRoom);
router.get("/", getRooms);
router.get("/:id", getRoomById);
router.put("/:id", protect, updateRoom);
router.delete("/:id", protect, deleteRoom);

module.exports = router;



