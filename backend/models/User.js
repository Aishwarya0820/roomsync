const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
        type: String,
        required: true,//field empty nahi ho sakta
    },

    email:{
        type: String,
        required: true,
        unique: true,//Duplicate email allow nahi karega
    },
    password: {
        type: String,
        required: true,
    },

    phone: {
        type: String,
        required: true,
    },
    watchlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room"
    }]
    },
    {
        timestamps: true, //createAt & updateAt auto add karega
    }
);

const User = mongoose.model("User", userSchema);
module.exports = User;