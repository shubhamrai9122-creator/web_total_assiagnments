const employeschema=require("../models/model.js");
const emplyecontroller={
    home: (req,res)=>{
        res.render("home");
    },
    add: async(req,res)=>{
        req.body.ip=req.ip;
         await employeschema.create(req.body);
        res.redirect("/viewall");
    },
    insertpage: async(req,res)=>{
        res.render("form");
    },
    edit: async (req,res)=>{
        const editdata= await employeschema.findById(req.params.id);
        res.render("edit",{editdata});
    },
    update: async (req,res)=>{
        await employeschema.findByIdAndUpdate(req.params.id,req.body,{
         new:true
        });
        res.redirect("/viewall");
    },
    delete: async (req,res)=>{
        await employeschema.findByIdAndDelete(req.params.id);
        res.redirect("/viewall");
    },
    viewall:async  (req,res)=>{
        const alldata= await employeschema.find();
        res.render("viewall",{alldata});
    },
    search: async (req,res)=>{
        const emp=req.query.name;
        const sea = await employeschema.find({
            employeename:{
               $regex:`^${emp}$`,
               $options :"i"
            }
        });
        res.render("viewall",{
          viewall:sea
        });
    }
}
module.exports=emplyecontroller;