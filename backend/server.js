const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Room = require("./models/Room");
const Booking = require("./models/Booking");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose.connect("mongodb://127.0.0.1:27017/hotel_booking")
.then(() => {
    console.log("MongoDB Connected");
})
.catch(err => {
    console.log("MongoDB Connection Error:", err);
});


/* LOGIN */

app.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        const user = await User.findOne({ username, password });

        if (user) {
            res.send("Login Successful");
        } else {
            res.send("Invalid Login");
        }

    } catch (error) {
        res.status(500).send("Login error");
    }

});


/* GET ROOMS */

app.get("/rooms", async (req, res) => {

    try {

        const rooms = await Room.find({}, {
            roomNumber: 1,
            type: 1,
            price: 1,
            _id: 0
        });

        res.json(rooms);

    } catch (error) {
        console.log(error);
        res.status(500).send("Error fetching rooms");
    }

});


/* BOOK ROOM */

app.post("/book", async (req, res) => {

    try {

        const booking = new Booking(req.body);

        await booking.save();

        res.send("Room booked successfully");

    } catch (error) {
        res.status(500).send("Booking error");
    }

});


/* VIEW BOOKINGS */

app.get("/bookings", async (req, res) => {

    try {

        const bookings = await Booking.find();

        res.json(bookings);

    } catch (error) {
        res.status(500).send("Error fetching bookings");
    }

});


/* CANCEL BOOKING */

app.delete("/cancel/:id", async (req, res) => {

    try {

        await Booking.findByIdAndDelete(req.params.id);

        res.send("Booking cancelled");

    } catch (error) {
        res.status(500).send("Error cancelling booking");
    }

});


/* START SERVER */

app.listen(8080, () => {
    console.log("Server running on http://localhost:8080");
});