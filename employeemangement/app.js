const express=require("express");
const app=express();
const port=3000;
const connectDB=require("./config/db");
connectDB();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const routes=require("./routes/routes");
app.use("/",routes);
app.set("view engine","ejs");
app.listen(port,()=>{
    console.log(`server is running at ${port}`);
})