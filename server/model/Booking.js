const mongoose=require("mongoose");

//schema
const BookingSchema=mongoose.Schema({
    car:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Car",
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    pickupDate:{
        type:Date,
        required:true,
    },
    returnDate:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        enum:["Pending","Confirmed","Cancelled"],
        default:"Pending"
    },
    price:{
        type:Number,
        required:true,
    }
},{timestamps:true})
module.exports=mongoose.model("Booking",BookingSchema)