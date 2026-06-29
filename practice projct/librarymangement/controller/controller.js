const libraryschema=require("../models/model.js");
const librarycontroller={
    home: (req,res)=>{
        res.render("home");
    },
    addbook: async (req,res)=>{
        req.body.ip=req.ip;
         console.log(req.body);
        await libraryschema.create(req.body);
        res.redirect("/viewall");
    },
    updatebook: async (req,res)=>{
        await libraryschema.findByIdAndUpdate(req.params.userid,req.body, {
            new:true
        })
        res.redirect("/viewall");
    },
    edit: async(req,res)=>{
         const editdata=await libraryschema.findById(req.params.userid);
         res.render("edit",{editdata});
    },
    deletebook: async (req,res)=>{
        await libraryschema.findByIdAndDelete(req.params.userid);
        res.redirect("/viewall");
    },
    viewall: async (req,res)=>{
        const data=await libraryschema.find();
        res.render("viewall",{data});
    },
    insertpage: async (req,res)=>{
        res.render("form");
    },
    search: async (req,res)=>{
        const bookname=req.query.name;
        const search = await libraryschema.find({
            bookname:{
                $regex:`^${bookname}$`,
                $options:"i"
            }
        });
        res.render("viewall",{
            data:search
        });   
    }
}
module.exports=librarycontroller;