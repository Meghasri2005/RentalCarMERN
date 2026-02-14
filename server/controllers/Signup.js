const User=require("../model/User");
const bcrypt=require("bcrypt");
const json=require("jsonwebtoken");

const Signup=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required"});
        }

        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);

        const newUser=await User.create(
            {   name,
                email,
                password:hashedPassword
            });

        const token=json.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"1d"});

        res.status(200).json({
            success:true,
            message:"User created successfully",
            token,
            user:{
                name:newUser.name,
                email:newUser.email
            }});



    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            message:"Server Error"})
    }
    
}
module.exports=Signup;