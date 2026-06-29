const mongoose=require("mongoose");
const libraryschema= new mongoose.Schema({
    bookname:{
        type:String,
        required:true
    },
     author:{
        type:String,
        required:true
    },
     category:{
        type:String,
        required:true
    },
     price:{
        type:String,
        required:true
    },
     quantity:{
        type:String,
        required:true
    }
});
module.exports=mongoose.model("library",libraryschema);

