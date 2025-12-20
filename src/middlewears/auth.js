const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req,res,next) => {

    try{
        //read the token from request  cookies 
        const cookies = req.cookies;
        const { token } = cookies;

        if(!token){
            return res.status(401).send("Please Login")
        }

        //validate the token
        const decodedObj = await jwt.verify(token,"FSpeidj398042hfeewf");
        
        const { _id } = decodedObj;

        //find the user

        const user = await User.findById(_id);
        if(!user){
            throw new Error("User not Found");
        }

        req.user = user;
        next(); // if the token is exists and user is exits i will call the next handller 

    }catch(err){
        res.status(400).send(`Error: ${err.message}`)
    }
}

    
module.exports = {
    userAuth,
}