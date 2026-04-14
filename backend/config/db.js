const mongoose=require("mongoose");
const connectDB=async()=>{
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/test');
        console.log("MongoDb connected");
    }
    catch(error){
        console.error("DB error:",error);
    }
};
module.exports=connectDB;
