const mongoose=require("mongoose");
const employeschema = new mongoose.Schema({
    employeename:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true
    },
     department:{
        type:String,
        required:true
    },
     salary:{
        type:Number,
        required:true
    },
     experience:{
        type:Number,
        required:true
    }
});
module.exports=mongoose.model("employee",employeschema);