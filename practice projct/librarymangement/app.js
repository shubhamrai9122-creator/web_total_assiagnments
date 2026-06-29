const express=require("express");
const connectDB = require("./config/db.js");
const libroute=require("./routes/route.js");
const app=express();
const port=3000;

connectDB();
app.use(express.json());
app.use(express.urlencoded({
    extended:true
}));
app.set("view engine","ejs");
app.use("/",libroute);
app.listen(port,()=>{
    console.log(`port is running at port ${port}`);
})