const express=require("express");
const error=require("./middleware/error.js");
const connectDB = require("./config/db.js");
const hospitalroute=require("./routes/hospitalroutes.js");
const app=express();
const port=3000;

connectDB();
app.use(express.json());
app.use(express.urlencoded({
    extended:true
}));

app.use(error);

app.set("view engine","ejs");
app.use("/",hospitalroute);
app.listen(port,()=>{
    console.log(`port is running at port ${port}`);
})