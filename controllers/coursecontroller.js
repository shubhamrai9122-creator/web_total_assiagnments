const Course=require("../models/course");
const courseController={
    home:(req,res)=>{
        res.render("home");
    },
    getcourse:async(req,res)=>{
        const allcourse=await Course.find();
        res.render("course",{allcourse});
    },
    insertpage:(req,res)=>{
        res.render("form");
    },
    addCourse:async(req,res)=>{
        req.body.ip=req.ip;
        await Course.create(req.body);
        res.redirect("/getdata");
    },
    editCourse:async(req,res)=>{
        const data=await Course.findById(req.params.userid);
        res.render("edit",{data});
    },
     updateCourse:async(req,res)=>{
        await Course.findByIdAndUpdate(req.params.userid,req.body,{
           new:true
        });
        res.redirect("/getdata");
     },
     deleteCourse:async(req,res)=>{
        await Course.findByIdAndDelete(req.params.id);
        res.redirect("/getdata");
     },
     searchCourse:async(req,res)=>{
        const keyword=req.query.CourseName;
        const allcourse=await Course.find({
            CourseName:{
                $regex:keyword,
                $options:"i"
            }
        });
        res.render("course",{allcourse});
     }
};
module.exports=courseController;