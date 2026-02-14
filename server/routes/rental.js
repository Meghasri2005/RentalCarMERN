const express=require("express");
const router=express.Router();



const Signup=require("../controllers/Signup");
const {Login,getData}=require("../controllers/Login");
const Rolechange=require("../controllers/Rolechange");
const {Auth}=require("../middlewares/Auth");
const {getCarById}=require("../controllers/Car");
const {Car}=require("../middlewares/Car");
const {addCar,getOwnerCars,isAvalidable,deleteCar,getAllCar}=require("../controllers/Car");
const {checkAvailabilityOfCar,creatingBooking,getUserBookings,getOwnerBookings,changingbookingStatus}=require("../controllers/Booking");
const {dashboard}=require("../controllers/Owner");





router.get("/car/:id",Car,getCarById);


router.post("/checkavailability",checkAvailabilityOfCar);
router.post("/createbooking",Auth,creatingBooking);
router.get("/userbookings",Auth,getUserBookings);
router.get("/ownerbookings",Auth,getOwnerBookings);
router.post("/changebookingstatus",Auth,changingbookingStatus);
router.get("/dashboard",Auth,dashboard);


module.exports=router;