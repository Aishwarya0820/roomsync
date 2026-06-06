const User = require("../models/User");

// 🔹 GET WATCHLIST
exports.getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("watchlist");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ success: true, watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 🔹 ADD TO WATCHLIST
exports.addToWatchlist = async (req, res) => {
  try {
    const { roomId } = req.params;
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.watchlist.includes(roomId)) {
      user.watchlist.push(roomId);
      await user.save();
    }

    res.json({ success: true, message: "Added to watchlist", watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 🔹 REMOVE FROM WATCHLIST
exports.removeFromWatchlist = async (req, res) => {
  try {
    const { roomId } = req.params;
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.watchlist = user.watchlist.filter(id => id.toString() !== roomId);
    await user.save();

    res.json({ success: true, message: "Removed from watchlist", watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
