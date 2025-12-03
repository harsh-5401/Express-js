const express=require("express");

const router=express.Router();

// import controller
const {dummyroute}=require("../controller/dummycontroller");
const { creatcomment } = require("../controller/commentcontroller");
const { creatpost, fetchpost } = require("../controller/postcontroller");
const { likepost, unlikepost } = require("../controller/likecontroller");


// mapping creat

router.get("/dummyroute", dummyroute) 
router.post("/comment/create", creatcomment); 
router.post("/post/create" , creatpost);
router.get("/get/posts" , fetchpost);
router.post("/like/post" , likepost);
router.post("/unlike/post" , unlikepost);


// export
module.exports=router;