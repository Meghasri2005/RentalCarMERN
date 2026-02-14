const Booking=require("../model/Booking");
const User=require("../model/User");
const Car=require("../model/Car");



//checking that the cars are booted in that time period
const checkAvailability=async (carId,pickupDate,returnDate)=>{
    
        //checking that all cars are in booking
        const bookings=await Booking.findOne({
                            car:carId,
                            status: { $in: ["Pending", "Confirmed"] },
                            pickupDate:{$lte:returnDate},
                            returnDate:{$gte:pickupDate}
                        });
    
        return !bookings;
        
    
}

//checking availability of cars in that destination in given date
const checkAvailabilityOfCar=async(req,res)=>{
    try{
        const {location,pickupDate,returnDate}=req.body;

        if(!location||!pickupDate||!returnDate)
        {
            return res.status(400).json({
                success:false,
                message:"every thing is needed"
            })
        }


        const cars=await Car.find({location:{ $regex: new RegExp(`^${location.trim()}$`, "i") },isAvailable:true})
       

        const pickup = new Date(pickupDate);
        const drop = new Date(returnDate);

        const availabilityCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickup, drop);
            return { ...car._doc, isAvailable };
        });


        const availablecars = (await Promise.all(availabilityCarsPromises)).filter(car => car.isAvailable);



        console.log("AVAILABLE CARS:", availablecars);
         

        
        
        return res.status(201).json({
            success:true,
            availablecars
        })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message: err.message,
            
        })
    }
}

const creatingBooking=async(req,res)=>{
    
    try{
        const {_id}=req.user;
        const {car,pickupDate,returnDate}=req.body;

        if(!car||!pickupDate||!returnDate)
        {
            return res.status(400).json({
                success:false,
                message:"all feilds are required"
            })
        }

        const iscarAvailable=await checkAvailability(car,pickupDate,returnDate);
        console.log("IS CAR AVAILABLE:", iscarAvailable);
        const carData=await Car.findById(car);
        console.log("CAR DATA:", carData);
        if(!iscarAvailable)
        {
            return res.json({
                success:false,
                message:"Cars are not available"
            })
        }
        //calculating prices
        const pickuped=new Date(pickupDate);
        const returned=new Date(returnDate);
        const noofDays=Math.ceil((returned-pickuped)/(1000*60*60*24));
        const price=(carData.pricePerDay*noofDays);


        const booking =await Booking.create({
            car,
            user:_id,
            owner:carData.owner,
            price,
            pickupDate,
            returnDate,
            
        })
            return res.status(200).json({
                success:true,
                message:"booking created successfully"
            })

    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"error in server"
        })
    }

}

const getUserBookings=async (req,res)=>{
    try{
        const {_id}=req.user;
        console.log("USER ID:", _id);
        if(!_id)
        {  
            return res.status(400).json({ 
                success:false,
                message:"we need the details of you"
            })
        }
        const Bookings=await Booking.find({user:_id}).populate("car").sort({ createdAt:-1 });
        console.log("USER BOOKINGS:", Bookings);

        return res.status(200).json({
            success:true,
            Bookings
        })

    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"error in server"
        })
    }
}

const getOwnerBookings=async (req,res)=>{
    try{
        const {_id}=req.user;
        if(!_id)
        {
            return res.status(400).json({
                success:false,
                message:"we need the detailse of you"
            })
        }
        
        if(req.user.role!=="Owner")
        {
            return res.json({
                success:false,
                message:"you are not owner"
            })
        }

        const bookings=await Booking.find({owner:_id}).populate("car user").select("-user.password").sort({createdAt:-1});

        return res.status(200).json({
            success:true,
            bookings
        })
    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"err in server"
        })
    }
    
}

const changingbookingStatus=async(req,res)=>{
    try{
            const {_id}=req.user;
            const {bookingId,status}=req.body;
            
            const booking=await Booking.findById(bookingId);
            if(booking.owner.toString()!==_id.toString())
            {
                return res.status(400).json({
                    success:false,
                    message:"you are not owner"
                })
            }
            const UpdatedStatus=await Booking.findByIdAndUpdate({_id:booking._id},{status:status})
            const UpdatedCar=await Car.findByIdAndUpdate({_id:booking.car},{isAvailable:status==="Confirmed"?false:true})

            return res.status(200).json({
                success:true,
                message:"Status changed to",
                UpdatedStatus,
            })
    }
    catch(err)
    {
        return res.json(500).json({
            success:false,
            message:"error in the server"
        })
    }
}

module.exports={checkAvailabilityOfCar,creatingBooking,getUserBookings,getOwnerBookings,changingbookingStatus};