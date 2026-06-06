const Booking = require("../models/Booking");//booking/request ka model
const Room = require("../models/Room");//room ka data

//SEND REQUEST (USER)

exports.createBooking = async (req, res) => {
    try{
        const{ roomId } = req.body;

        //check room exists
        const room = await Room.findById(roomId);
        if(!room){
            return res.status(404).json({message: "Room not found"});
        }

        //prevent duplicate request
        const existing = await Booking.findOne({
            room: roomId,
            user: req.user,

        });

        if (existing){
            return res.status(400).json({message: "Aready requested"});
        }

        const booking = await Booking.create({
            room: roomId,
            user: req.user,
        })
        res.status(201).json({
            message: "Request sent",
            booking,
        })
        
    }catch(error){
        res.status(500).json({message: "server error"});
    }
};

//get my requests (User)
exports.getMyRequests = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user })
            .populate("room")
            .populate("user", "name email");
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: "server error" });
    }
};

exports.getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate({
        path: "room",
        match: { createdBy: req.user },
      })
      .populate("user", "name email");

    const filtered = bookings.filter((b) => b.room !== null);

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 APPROVE / REJECT
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body; // approved / rejected

    const booking = await Booking.findById(req.params.id).populate("room");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // 🔥 OWNER CHECK
    if (booking.room.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    booking.status = status;
    await booking.save();

    res.json({
      message: `Booking ${status}`,
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};