const express = require("express");
const profileRouter = express.Router();
const { userAuth } = require("../middlewears/auth");
const { validateProfileData } = require("../utils/validation");

profileRouter.get("/profile/view", userAuth, async(req,res)=>{
 
    try {
  
      const user = req.user;
  
      if(!user){
        throw new Error("User does not exits")
      }
      res.json({message:"Profile fech Successfully", data:user});
       
    } catch (error) {
        res.status(404).send(`please login : ${error.message}`);
    }
  
})

profileRouter.patch("/profile/edit", userAuth, async (req,res)=>{

   try{
    
    if(!validateProfileData(req)){
       throw new Error("Invalid Edit Request");
    }

    const loginUser = req.user;

     Object.keys(req.body).forEach((key)=>{
        return loginUser[key] = req.body[key];
     });
       await loginUser.save();

     res.send(`Profile Updated Successfully: ${loginUser}`);

   }catch(err){
    res.status(400).send(`Failed to Edit the profile ${err.message}`);
   }
});


module.exports = profileRouter ;