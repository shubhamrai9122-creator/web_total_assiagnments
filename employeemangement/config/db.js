const mongoose=require("mongoose");
const connectDB = async () =>{
    try{
        await mongoose.connect("mongodb://localhost:27017/employeemangement");
        console.log("mongoose connnected");
    }catch(error){
        console.log(error);
    }
}
module.exports=connectDB;