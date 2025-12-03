const express=require("express");

const router=express.Router();

//import controller
// as routes are mapped to controller 

const {creattodo}=require("../controller/creattodo");

//define Api routes put ,post etc 

router.post("/creattodo" , creattodo);

module.exports=router;