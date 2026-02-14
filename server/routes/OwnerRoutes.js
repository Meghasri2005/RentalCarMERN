
const express=require('express')
const OwnerRouter=express.Router();



const Rolechange=require("../controllers/Rolechange");
const {Auth}=require("../middlewares/Auth")
const {CarAuth}=require("../middlewares/Car");
const {addCar,getOwnerCars,isAvalidable,deleteCar,getAllCar}=require("../controllers/Car");
const {dashboard}=require("../controllers/Owner");
const {upload}=require("../middlewares/multer")


const {getOwnerBookings}=require("../controllers/Booking");
OwnerRouter.post("/rolechange",Auth,Rolechange);
OwnerRouter.post("/addcar",upload.single("image"),Auth,addCar);
OwnerRouter.get("/ownercars",Auth,getOwnerCars);
OwnerRouter.post("/isavailable/:id",CarAuth,isAvalidable);
OwnerRouter.get("/bookings",Auth,getOwnerBookings);
OwnerRouter.post("/deletecar/:id",CarAuth,deleteCar)
OwnerRouter.get("/dashboard",Auth,dashboard);

module.exports = OwnerRouter;
