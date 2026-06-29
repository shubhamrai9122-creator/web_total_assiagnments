const mongoose=require("mongoose");
const connectDB=async()=>{
     try{
        await mongoose.connect("mongodb+srv://shubham:aELDiU5L79VHmgfA@youtube-backend.nq7hybm.mongodb.net/modiji");
        console.log("moongoose connected");
     }
     catch(err){
        console.log(err)
     }
}
module.exports=connectDB;