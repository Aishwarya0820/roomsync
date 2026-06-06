const express = require('express');
const router = express.Router();

const {
    createBooking,
    getMyRequests,
    getOwnerBookings,
    updateBookingStatus,
} = require('../controllers/bookingController');

const protect = require('../middleware/Auth');

router.post("/", protect, createBooking);
router.get("/my", protect, getMyRequests);

//owner
router.get("/owner", protect, getOwnerBookings);
router.put("/:id", protect, updateBookingStatus);

module.exports = router;

