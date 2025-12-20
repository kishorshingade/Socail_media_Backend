const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    firstName :{
        type: String,
        required: true
    },
    lastName : {
        type: String
    },
    emailId : {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Please Enter Valid Email")
            }
        }
    },
    password : {
        type: String,
        required: true
    },
    age : {
        type: Number
    },
    gender : {
        type: String,
        validate(value){
            if(!["Male","Female","Others"].includes(value)){
                throw new Error("Gender is Not valid")
            }
        }
          
    },
    photoUrl :{
        type: String
    },
    about :{
        type: String,
        default:  "This is Default about Description"
    },
    skills :{
      type: [String]
    }
},{
    timestamps: true
});

const User = mongoose.model("User",userSchema);

module.exports = User;

    