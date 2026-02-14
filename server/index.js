
const express=require("express");
const cors=require("cors");
const app=express();

require("dotenv").config()
const PORT=process.env.PORT||4000;

app.use(cors()); 
app.use(express.json());

const User=require("./routes/User");
const OwnerRoutes=require("./routes/OwnerRoutes")
const Booking=require("./routes/Booking")


app.use("/api/user",User)
app.use("/api/owner",OwnerRoutes)
app.use("/api/Booking",Booking)





const dbConnect=require("./config/Database");
dbConnect();


app.listen(PORT,()=>{
    console.log(`server started successfully at Port ${PORT}`)
})


app.get("/",(req,res)=>{
    res.send(`<h1>this is HomePage of RentalApp</h1>`);
})