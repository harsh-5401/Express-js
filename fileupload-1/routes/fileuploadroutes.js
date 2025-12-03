const express=require("express");

const router=express.Router();

//import controller
const {fileupload, imageupload, videoupload, imagereduceupload}=require("../controller/fileuploadcontroller")


// creat routes

router.post("/imageupload" , imageupload);
router.post("/videoupload" , videoupload);
router.post("/imagereduceupload" , imagereduceupload);
router.post("/fileupload" , fileupload);


//export router

module.exports=router;

