//import model

const Post=require("../model/postmodel")


// bussiness logic

async function creatpost(req,res){
    try{
        const {title,body}=req.body;
        const post=new Post({
            title,body
        });

        const savedpost=await post.save();

        res.json({
            post:savedpost,
        })
    }
    
    catch(error){
        return res.status(500).json({
            message:"error while creating post",
        })
    }
}

// fetch all post 

async function fetchpost(req,res){
    try{
        const allposts=await Post.find()
        .populate("likes").populate("comments").exec();

        res.json({
            posts:allposts,
        })
    }
    
    catch(error){
        return res.status(500).json({
            message:"error while fetching all posts",
            message:error.message,
        })
    }
}

// exporting your controller

module.exports={creatpost , fetchpost};

