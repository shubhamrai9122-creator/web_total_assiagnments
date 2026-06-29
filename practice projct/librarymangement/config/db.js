const mongoose=require("mongoose");
const connectDB = async () =>{
    try{
    await mongoose.connect("mongodb://localhost:27017/librarymanagement");
    console.log("mongooose connected");
    }catch(error){
        console.log(error);
    }
}
module.exports=connectDB;