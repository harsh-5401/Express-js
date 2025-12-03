const express=require("express");
const router=express.Router();

//import controller
const {login, signup} =require("../controller/auth");


router.post("/signup", signup);
router.post("/login" , login);

//protected routes

const { authentication, isStudent, isadmin } = require("../midddleware/authentication");
const userdata = require("../model/userdata");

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


// router.get("/getemail" , authentication , async(req,res)=>{
//     try{
//         const id=req.user.id;
//         const user=await userdata.findOne({_id:id});
//         console.log("user" , user);
//         res.status(200).json(
//             {
//                 success:true,
//                 user:user,
//                 message:"welcome to user route"
//             }
//         )

//     }catch(error) {
//         res.status(500).json(
//             {
//                 success:false,
//                 error:error.message,
//                 message:"code fatt gya"
//             } 
//         )
//     }
// })

module.exports=router;