const controller=require("../controller/controller.js");
const express=require("express");
const route=express.Router();
route.get("/",controller.home);
route.get("/viewall",controller.viewall)
route.get("/search",controller.search);
route.post("/add",controller.addbook);
route.get("/edit/:userid",controller.edit);
route.get("/add",controller.insertpage);
route.post("/update/:userid",controller.updatebook);
route.get("/delete/:userid",controller.deletebook);
module.exports=route;