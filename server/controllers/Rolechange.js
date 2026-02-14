const User = require("../model/User");

const Rolechange = async (req, res) => {
  try {

    const {_id}=req.user;
    console.log("USER ID:", _id);
    if(req.user.role!=="Owner")
      {
          return res.json({
                    success:false,
                    message:"you are not owner"
          })
     }
    if (!req.user) {
      return res.json({ 
        success:false,
        message: "First Login" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { role: "Owner" },
      { new: true }
    );

    res.status(200).json({
      success:true,
      message: "Role updated to Owner successfully",
      user: {
        id: updatedUser._id,
        role: updatedUser.role,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ 
      success:false,
      message: "Server Error" });
  }
};

module.exports = Rolechange;
