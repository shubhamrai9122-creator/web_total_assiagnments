const app=require("./app.js");
const connectDb=require("./config/db.js");

const port =3000;
connectDb();
app.listen(port,()=>{
     console.log("server is running at 3000");
})