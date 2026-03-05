const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
    roomNumber: Number,
    type: String,
    price: Number,
    isAvailable: Boolean
});

module.exports = mongoose.model("Room", RoomSchema);