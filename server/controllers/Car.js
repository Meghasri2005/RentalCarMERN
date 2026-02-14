const fs = require("fs");
const imagekit = require("../config/ImageKit");


const Car=require("../model/Car");
const User = require("../model/User");
const jwt=require("jsonwebtoken");
require("dotenv").config()

const addCar=async(req,res)=>{
    try{

        
        const {id}=req.user;
        const car=JSON.parse(req.body.carData);
        const imageFile=req.file;
        // upload image to imagekit;
        
        if (!imageFile) {
            return res.status(400).json({
                success: false,
                message: "Image file is required"
            });
        }
        const response=await imagekit.files.upload({
            file: fs.createReadStream(imageFile.path),
            fileName: Date.now() + "-" + imageFile.originalname,
            folder: "/cars"
        })

        // for url generation ,works for both images and videos
        var optimizedimageURL=imagekit.helper.buildSrc({
            src:response.url,
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
            transformation:[
                {width:1280,//width resizing
                quality:80,//auto conpression
                format:'webp',//convert to mordern formate
                }
            ]
        });
        

        const image=optimizedimageURL;
        console.log(image)
        await Car.create({...car,owner:id,image})

        res.json({
            success:true,
            message:'car added'
        })

    }
    catch(err)
    {
        console.log(err.message);
        res.status(500).json({
            success:false,
            message:err.message
        })
    }

        


    //     if(req.user.role!=="Owner"|| !existingUser){
    //         return res.status(403).json({message:"Only Owners can add cars after login"});
    //     }

    //     if(!id){
    //         return res.status(400).json({message:"User ID is required"});
    //     }
        
        

    //     const {model,brand,year,pricePerDay,category,FuelType,seatingCapacity,location}=req.body;

    //     if(!model || !brand || !year || !pricePerDay || !category || !FuelType || !seatingCapacity || !location){
    //         return res.status(400).json({message:"All fields are required"});
    //     }

    //     console.log(model,brand,year,location);
    //     const newCar=await Car.create({
    //         owner:existingUser._id,
    //         model,
    //         brand,
    //         year,
    //         pricePerDay,
    //         category,
    //         FuelType,
    //         seatingCapacity,
    //         location
    //     });

    //     //we are creating token
    //     const token=jwt.sign({id:newCar._id},process.env.JWT_SECRET,{expiresIn:"1d"});
        
    //     return res.status(201).json({
    //         success:true,
    //         message:"Car added successfully",car:newCar,token});
    // }
    // catch(err){
    //     console.log(err);
    //     return res.status(500).json({
    //         success:false,
    //         message:"Server Error"})
    // }
}




const getOwnerCars=async(req,res)=>{
    try{
        const id=req.user.id;
        const cars=await Car.find({owner:id});
        return res.status(200).json({
            success:true,
            message:"Owner Cars retrieved successfully",cars});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Server Error"})
    }
}


const isAvalidable=async(req,res)=>{
    try{
        const carId=req.params.id; 
        console.log(carId);
        const car=await Car.findById(carId);
        console.log(car)
        if(!car){
            return res.status(404).json({
                success:true,
                message:"Car not found"});
        }   
        const UpdatedCar=await Car.findByIdAndUpdate(carId,{$set:{isAvailable:!car.isAvailable}},{new:true});
        console.log(UpdatedCar);

        return res.status(200).json({
            success:true,
            message:"Car availability retrieved successfully",
            UpdatedCar});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Server Error"})
    }
}


const deleteCar=async (req,res)=>{

    try{
        const id=req.params.id
        if(!id){
            return res.json({
                success:false,
                message:"car id required"

            })}
        
        const car=await Car.findByIdAndDelete(id,{"owner":" "},{new:true});
        return res.json({
            success:true,
            message:"Ower deleted the Car"
        })   
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Server Error"})
    }
}

const getAllCar=async(req,res)=>{
    try{
        const cars=await Car.find({isAvailable:true});
        return res.status(200).json({
            success:true,
            message:"All Cars retrieved successfully",cars});
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"some error"
        })
    }
}

const getCarById=async(req,res)=>{
    try{
        const id=req.params.id;
        if(!id){
            return res.josn({
                success:false,
                message:"car id required"

            })}
        const car=await Car.findById(id);
        return res.status(200).json({
            success:true,
            message:"car details fetched",
            car
        })
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"error in the server",
        })
    }
}




module.exports={getOwnerCars,addCar,isAvalidable,deleteCar,getAllCar,getCarById};