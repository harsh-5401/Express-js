const express=require("express");

const router=express.Router();

//import controller
// as routes are mapped to controller 

const {creattodo}=require("../controller/creattodo");
const {gettodo,gettodobyid}=require("../controller/gettodo");
const {updatetodo}=require("../controller/updatetodo");
const { deletetodo } = require("../controller/deletetodo");

//define Api routes put ,post etc 

router.post("/creattodo" , creattodo);

router.get("/gettodos", gettodo);

router.get("/gettodobyid/:id", gettodobyid);

router.put("/updatetodo/:id" ,updatetodo);

router.delete("/deletetodo/:id",deletetodo)

module.exports=router;