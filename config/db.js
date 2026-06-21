const mongoose=require("mongoose");
const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb+srv://shubham:aELDiU5L79VHmgfA@youtube-backend.nq7hybm.mongodb.net/studentproject")
        console.log("mongoose Connected");
    }catch (err){
        console.log(err);
    }
};
module.exports=connectDB;