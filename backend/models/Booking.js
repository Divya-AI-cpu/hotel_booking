const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    name: String,
    room: Number,
    checkin: String,
    checkout: String
});

module.exports = mongoose.model("Booking", BookingSchema);