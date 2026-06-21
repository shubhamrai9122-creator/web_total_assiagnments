const mongoose=require("mongoose");

const courseschema=new mongoose.Schema({
    CourseName:String,
    TrainerName:String,
    Duration:String,
    Fees:Number,
    Mode:String
});
module.exports=mongoose.model("course",courseschema);