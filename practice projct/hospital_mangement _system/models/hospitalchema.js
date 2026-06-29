const mongoose=require("mongoose");
hospitalschema= new mongoose.Schema({
    patientname:{
        type : String,
        minlength: 3,
        required: true
    },
    age:{
        type:Number,
        required:true
    },
    diseases:{
        type : String,
        minlength: 3,
        required: true
    },
    doctorname:{
       type : String,
        minlength: 3,
        required: true 
    },
    fees:{
        type:Number,
        required:true
    }
});
module.exports=mongoose.model("hospital",hospitalschema);