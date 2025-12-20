const express = require("express");
const { userAuth } = require("../middlewears/auth");
const ConnectionRequest = require("../models/connectionRequests");
const User = require("../models/user");
const requestRouter = express.Router();


requestRouter.post("/request/send/:status/:toUserId",userAuth, async (req,res)=>{
     
    try{
       const fromUserId = req.user._id;
       const toUserId = req.params.toUserId;
       const status = req.params.status;

       const allowedStatus = ["ignore", "interested"];
       if(!allowedStatus.includes(status)){
        return res.status(400).json({
            message:"Invalid Status Type : " + status
        })
       }

       // if there is existing connection request  already send or pending 
       const existingConnectionRequest = await ConnectionRequest.findOne({
        $or : [
          {fromUserId, toUserId},
          {fromUserId : toUserId , toUserId : fromUserId}
        ]
       });

       // user Exits or not 
       const toUser = await User.findById(toUserId);

       if(!toUser){
        throw new Error("User Not Exits");
       }

       if(existingConnectionRequest){
        throw new Error("Connection Request Already Exists !!")
       }

       const connectionRequest = new ConnectionRequest({
        fromUserId , toUserId , status
       });

       const data =  await connectionRequest.save();

       res.json({
        message:"Connection Request Send Successfully !",
        data
       });


    }catch(err){
      res.status(400).send(`Failed to Send the Request: ${err.message}`)
    }

})

requestRouter.post("/request/review/:status/:requestId", userAuth, async (req,res)=>{
  try{
       // validate the status
    const loggedInUser = req.user;
    const {status , requestId } = req.params;
    const allowedStatus = ["accepeted", "rejected"];
    
    if(!allowedStatus.includes(status)){
      throw new Error("Status not Allowed");
    }

     //check requets id present in database or not
      //status = intrested 
    //request id should be valid
     const connectionRequest = await ConnectionRequest.findOne({
      _id: requestId,
      toUserId : loggedInUser._id,
      status : "interested"
     });

     if(!connectionRequest){
      throw new Error("Connection Request Not Found");
     }

     // if i find the  coonection request is maching status is interested touserId is same 
     // as logged in user then i am save the satus  and safely modify the status

     connectionRequest.status = status ;  // this is coming from url params
     
     const data = await connectionRequest.save();
     
     res.send(`Connection Request : ${status} , ${data}`)

  }catch(err){
    res.status(400).send(`Error : ${err.message}`)
  }
})

module.exports = requestRouter;