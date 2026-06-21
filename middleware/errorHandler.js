const { error } = require("console");

const errorHandler=(err,req,res,next)=>{
    console.log(err);
    res.status(err.status|| 500).json({
        success:false,
        message:err.message||"INTERNAL SErVER ERROR"
    });
};
module.exports=errorHandler;
