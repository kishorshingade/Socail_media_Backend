const express = require('express');
const { userAuth } = require('../middlewears/auth');
const ConnectionRequestModel = require('../models/connectionRequests');
const User = require('../models/user');
const userRouter = express.Router();

const USER_SAFE_DATA = "firstName lastName age gender photoUrl about skills"

// get all pending connectin requests for login user
userRouter.get("/user/requests/received", userAuth, async(req,res)=>{
    try{

        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequestModel.find({
            toUserId : loggedInUser._id,
            status : "interested"
        }).populate("fromUserId",["firstName","lastName","photoUrl","about","age","gender"]);

        res.json({message:"Request Fech Successfully", data:connectionRequests});

    }catch(err){
        res.status(400).send(`Error : ${err.messgae}`);
    }
});


userRouter.get("/user/connections", userAuth , async (req,res) =>{
    try{

        const loggedInUser = req.user;

        const connections = await ConnectionRequestModel.find({
            
            $or : [
                {toUserId : loggedInUser._id, status : "accepeted"},
                {fromUserId : loggedInUser._id, status : "accepeted"}
            ]
        }).populate("fromUserId",["firstName","lastName","photoUrl","about","age","gender"])
        .populate("toUserId",["firstName","lastName","photoUrl","about","age","gender"])

        const data = connections.map((row)=>{
            if(row.fromUserId._id.toString() === loggedInUser._id.toString()){
                return row.toUserId;
            }
            return row.fromUserId;
        });

        res.json({message:"Connections Fetch",data});

    }catch(err){
        res.status(400).json({message:"error" + err.message});
    }
});

userRouter.get("/feed", userAuth , async (req,res)=>{
    try{
        // user should see all user cards except 
        // 1. his own card
        // 2. his connecions 
        // 3. ignored peole
        // 4. alredy send connection request 


        const loggedInUser = req.user;

       

        //find all connection requests (send + recevided)
        const connectionRequests = await ConnectionRequestModel.find({
            $or : [
                {fromUserId : loggedInUser._id},
                {toUserId : loggedInUser._id}
            ]
        }).select("fromUserId , toUserId");

        const hideUsersFromFeed = new Set();
        connectionRequests.forEach(req => {
            hideUsersFromFeed.add(req.fromUserId.toString());
            hideUsersFromFeed.add(req.toUserId.toString());
        });

        const users = await User.find({
          $and: [
            {_id: {$nin: Array.from(hideUsersFromFeed)}},
            {_id : {$ne: loggedInUser._id}}
          ]  
        }).select(USER_SAFE_DATA)
        res.send(users)
    }catch(err){
      res.status(400).json({message:"Failed",err})
    }
});

module.exports = userRouter;