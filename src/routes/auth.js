const express = require("express");
const authRouter = express.Router();
const User = require("../models/user");
const { validateSignupData, validateLoginData } = require("../utils/validation");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


authRouter.post("/signup",  async (req, res) => {

    try {
    
    // validation of data
    validateSignupData(req)
    
    //encrypt Password
     const {firstName, lastName , emailId , password , age , gender , photoUrl , about , skills } = req.body
    
     const hashPassword = await bcrypt.hash(password,10)
    
    //creating a new instance  of user model 
    
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: hashPassword,
            age,
            gender,
            photoUrl,
            about,
            skills
        });
    
        await user.save();
        res.json({message:"Register Success", data:user})
      } catch (err) {
        res.status(400).send(`Failed to add: ${err.message}`);
      }
    
});

authRouter.post("/login", async (req,res)=>{
   
    try{
      validateLoginData(req);
  
      const { emailId, password } = req.body;
      const user = await User.findOne({emailId:emailId});
      if(!user){
        throw new Error("User Not Found");
      }
  
      const isValidPassword = await bcrypt.compare(password,user.password);
      if(isValidPassword){
        // here user will found create the jwt token
           const token = await jwt.sign( {_id:user._id}, "FSpeidj398042hfeewf", {expiresIn:"1d"} )
          
        // add the token to cookie and send the response to the user 
          res.cookie("token",token)
  
        res.json({message:"Login Successfully", data:user})
      }else{
        throw new Error("Invalid Password");
      }
  
    }catch(err){
       res.status(400).send(`Failed to Login: ${err.message}`);
    }
  
});


authRouter.post("/logout", async (req,res)=>{
    try{

        res.cookie("token",null,{
            expires: new Date(Date.now())
        });

        res.send(`Log out`);

    }catch(err){
        res.status(400).send(`Failed to log out: ${err.message}`);
    }
})


module.exports = authRouter;