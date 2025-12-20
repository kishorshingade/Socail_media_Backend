const mongoose = require('mongoose');
const connectionUrl = "mongodb+srv://kishor123:rSNAD5nLvfHMWPFv@cluster0.iyqy2ib.mongodb.net/devTinder";
// const connectionUrl = "mongodb://localhost:27017/devTinder";
// const connectionUrl = "mongodb://127.0.0.1:27017/devTinder";

 
const connectionDb = async () =>{
    await mongoose.connect(connectionUrl)
}

module.exports = connectionDb ;

