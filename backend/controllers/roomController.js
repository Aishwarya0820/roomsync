const Room = require("../models/Room");

// ✅ Simple in-memory cache
const cache = {};

const setCache = (key, data, ttl = 60000) => {
  cache[key] = data;
  setTimeout(() => delete cache[key], ttl);
};

const getCache = (key) => cache[key];


// 🔹 CREATE ROOM (Protected)
exports.createRoom = async (req, res) => {
  try {
    const room = await Room.create({
      ...req.body,
      createdBy: req.user,
    });

    // ✅ Clear cache
    Object.keys(cache).forEach(key => delete cache[key]);

    res.status(201).json({
      message: "Room created",
      room,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 GET ALL ROOMS + FILTER + PAGINATION + CACHE
exports.getRooms = async (req, res) => {
  try {
    const { city, rent, gender, category, page = 1, limit = 10 } = req.query;

    const filters = {};

    if (city) filters.city = city;
    if (gender) filters.genderPreference = gender;
    if (category) filters.category = category;
    if (rent) filters.rent = { $lte: Number(rent) };

    // ✅ Unique cache key
    const cacheKey = `rooms_${JSON.stringify(req.query)}`;

    // ✅ Check cache
    if (cache[cacheKey]) {
      return res.json({
        source: "cache",
        data: cache[cacheKey],
      });
    }

    // ✅ Optimized DB query
    const rooms = await Room.find(filters)
      .select("title city rent image createdBy")
      .populate("createdBy", "name email")
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // ✅ Store in cache
    setCache(cacheKey, rooms);

    res.json({
      source: "database",
      data: rooms,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 GET SINGLE ROOM + CACHE
exports.getRoomById = async (req, res) => {
  try {
    const cacheKey = `room_${req.params.id}`;

    // ✅ Check cache
    if (cache[cacheKey]) {
      return res.json(cache[cacheKey]);
    }

    const room = await Room.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // ✅ Store in cache
    setCache(cacheKey, room);

    res.json(room);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 UPDATE ROOM (Owner Only)
exports.updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // ✅ Clear cache
    Object.keys(cache).forEach(key => delete cache[key]);

    res.json({
      message: "Room updated",
      updatedRoom,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 DELETE ROOM (Owner Only)
exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await room.deleteOne();

    // ✅ Clear cache
    Object.keys(cache).forEach(key => delete cache[key]);

    res.json({ message: "Room deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};