const express=require("express");
const app=express();
const connectDb=require("./config/db.js");
const mongoschema=require("./models/yt.js");
const notemodel = require("./models/yt.js");
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("server is hello at 3000");
})
// app.get("/about",(req,res)=>{
//     res.send("about page");
// })
connectDb();
// const notes=[];
// app.post("/notes",(req,res)=>{
//   notes.push(req.body);
//   res.status(201).json({
//     message:"note created sucesfully"
//   })
// })
// app.get("/notes",(req,res)=>{
//     res.status(200).json({
//       message:"notes send succesfully",
//       notes:notes
//     })
// })
// app.delete('/notes/:index',(req,res)=>{
//     const index=req.params.index
//     delete notes[index]
//     res.json({
//         message:"node deleted sucesffuly"
//     })
// })
// app.patch('/notes/:index',(req,res)=>{
//     const index=req.params.index
//     const description=req.body.description
//     notes[index].description=description
//     res.status(200).json({
//         message:"node updated sucessfully"
//     })

// })

app.post('/notes',async(req,res)=>{
    console.log(req.body);
    const data=req.body;
    await notemodel.create({
        title:data.title,
        description:data.description
    })
    res.status(201).json({
        message:"note created succesfully"
    })
    
})
app.get('/notes',async(req,res)=>{
    const notes=await notemodel.find();
    res.status(200).json({
        message:"notes fetched succesfully",
        notes:notes
    })
});
// app.get("/notes",(req,res)=>{
//     res.json({
//         message: "message is sent",
//         notes: notes
//     });
// });
// app.get("/notes",(req,res)=>{
//     res.send(notes,"message id sent");
   
// })
module.exports=app;
// app.listen(port,()=>{
//      console.log("server is running at 3000");
// })