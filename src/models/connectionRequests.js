const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema({
     fromUserId : {
        type: mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "User"  
     },
     toUserId : {
      type : mongoose.Schema.Types.ObjectId,
      required : true,
      ref : "User"
       },  
     status :{
        type : String,
        required : true,
        enum : {
            values : ["ignore", "interested", "accepeted", "rejected"],
            message : `{VALUE} is incorrect status type`
        }
     }
},{
    timestamps: true
})

// connectionRequestSchema.pre("save", function(next){
//    const connectionRequest = this;
//    // check if fromUserId is same as toUserId
   
//    if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
//       throw new Error("Cannot send Connection Request to Your Self !");
//    }
//    next();
// });

const ConnectionRequestModel = mongoose.model("ConnectionRequets", connectionRequestSchema);
module.exports = ConnectionRequestModel;