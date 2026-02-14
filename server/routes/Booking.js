const express=require('express')
const Booking=express.Router();


const {checkAvailabilityOfCar,creatingBooking,getUserBookings,getOwnerBookings,changingbookingStatus}=require("../controllers/Booking");
const {Auth}=require("../middlewares/Auth");


Booking.post("/checkavailability",checkAvailabilityOfCar);
Booking.post("/create",Auth,creatingBooking);
Booking.get("/user",Auth,getUserBookings);

Booking.post("/changestatus",Auth,changingbookingStatus);

module.exports = Booking;