const mongoose=require("mongoose");
const connectDB= async () =>{
    try{
        await mongoose.connect("mongodb+srv://shubhamrai9122_db_user:fO5OyzR94hc9IXKd@cluster0.y2udxpq.mongodb.net/hospitalmangement");
        console.log("mongoose connected");
    }catch(error){
        console.log(error);
    }
}
module.exports=connectDB;