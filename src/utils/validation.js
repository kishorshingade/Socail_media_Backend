const validator = require("validator");


const validateSignupData = (req) =>{

    const {firstName,lastName,emailId,password} = req.body;
    if(!firstName || !lastName){
        throw new Error("Name is not Valid");
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("Enter a valid eamail")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Enter a Strong Password")
    }
}



const validateLoginData = (req) =>{
    const {emailId} = req.body;
    if(!validator.isEmail(emailId)){
        throw new Error("Please Enter a Valid Email")
    }
}

const validateProfileData = (req) =>{
   
    const allowEditFeilds = [
        "firstName","lastName","age","gender","photoUrl","about","skills"
    ]

    const isEditAllowed = Object.keys(req.body).every((feild)=>{
        return allowEditFeilds.includes(feild);
    });

    return isEditAllowed;
}

module.exports = {
     validateSignupData,
     validateLoginData,
     validateProfileData
}