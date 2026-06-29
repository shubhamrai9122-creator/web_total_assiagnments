const hospitalschema=require("../models/hospitalchema");
const hospitalcontroller={
    home: (req,res)=>{
      res.render("home");
    },
    add : async (req,res)=>{
        req.body.ip=req.ip;
        const add= await hospitalschema.create(req.body);
        res.redirect("/viewall");
    },
    insertpage: async (req,res)=>{
       res.render("form");
    },
    edit : async(req,res)=>{
       const editdata= await hospitalschema.findById(req.params.userid);
       res.render("update",{editdata});
    },
    update : async (req,res)=>{
        const updateddata= await hospitalschema.findByIdAndUpdate(req.params.userid,req.body,{
            new:true
        });
        res.redirect("/viewall");
    },
    delete : async (req,res)=> {
        const deletedata=await hospitalschema.findByIdAndDelete(req.params.userid);
        res.redirect("/viewall");
    },
    viewall: async (req,res)=>{
        const viewdata= await hospitalschema.find();
        res.render("/viewall",{viewdata});
    },
    search: async (req,res)=>{
        const name=req.query.patientname;
        const search= await hospitalschema.find({
            patientname :{
                $regex:`^${name}$`,
                $options:"i"
            }
        });
        res.render("viewall",{
            viewall:search
        });
    }
}
module.exports=hospitalcontroller;