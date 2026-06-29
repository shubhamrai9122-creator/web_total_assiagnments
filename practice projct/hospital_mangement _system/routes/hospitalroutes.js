const controller=require("../controller/hospital.controller");
const  express=require("express")
const route=express.Router();
route.get("/",controller.home);
route.get("/search",controller.search);
route.post("/add",controller.add);
route.get("/edit/:userid", controller.edit);
route.post("/update/:userid",controller.update);
route.get("/delete/:userid",controller.delete);
route.get("/viewall",controller.viewall);
route.get("/adddata",controller.insertpage);
module.exports=route;


