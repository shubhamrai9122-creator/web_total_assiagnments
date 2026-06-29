const { name } = require("ejs");
const mongoose=require("mongoose");
const { title } = require("node:process");
const noteschema=new mongoose.Schema({
    title:String,
    description:String
});
const notemodel=mongoose.model("note",noteschema);
module.exports=notemodel;