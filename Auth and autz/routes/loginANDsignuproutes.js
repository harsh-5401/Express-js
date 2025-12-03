const express=require("express");
const router=express.Router();

//import controller
const {login, signup} =require("../controller/auth");


router.post("/signup", signup);
router.post("/login" , login);

//protected routes

const { authentication, isStudent, isadmin } = require("../midddleware/authentication");

router.get("/test" , authentication , (req,res)=>{
    res.send({
        success:true,
        message:"welcome to test route which is protected"
    })
});

router.get("/student" , authentication , isStudent , (req,res)=>{
    res.json(
        {
            success:true,
            message:"welcome to protected route for students"
        }
    )
});

router.get("/admin" , authentication , isadmin , (req,res)=>{
    res.json(
        {
            success:true,
            message:"welcome to protected route for admin"
        }
    )
});

module.exports=router;