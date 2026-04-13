const mongoose = require("mongoose");

const connectDb = async() =>{
    try{
 await mongoose.connect(process.env.MONGO_URI);
 console.log("mongodb connected");
    }
    catch(err){
        console.log("There is some error while connecting to that database");
    }
};
module.exports = connectDb