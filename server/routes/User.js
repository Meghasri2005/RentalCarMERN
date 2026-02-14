const express=require('express')
const UserRouter=express.Router();


const Signup=require("../controllers/Signup");
const {Login,getData}=require("../controllers/Login");
const {Auth}=require("../middlewares/Auth")
const {getAllCar}=require("../controllers/Car");

UserRouter.post("/signup",Signup);
UserRouter.post("/login",Login);
UserRouter.get("/data",Auth,getData);
UserRouter.get("/cars",getAllCar);

module.exports = UserRouter;
