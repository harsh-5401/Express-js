//import model

const Post=require("../model/postmodel");
const Like=require("../model/likemodel");
const { post } = require("../routes/postroutes");


// bussiness logic

async function likepost(req,res){
    try{
        // fetch data from req ki body
        const {post,user}=req.body;
        // creat like object to use save function
        const like= new Like({
            post,user,
        });

        const savedlike=await like.save();

        //update post collection
        const updatedpost=await Post.findByIdAndUpdate(post , { $push:{likes: savedlike._id} } , {new:true})
        .populate("likes")
        .exec();

        res.send({
            post:updatedpost,
        })
    }
    
    catch(error){
        return res.status(500).json({
            message:"error while creating post",
            message:error.message,
        })
    }
}

// fetch all post 

async function unlikepost(req,res){
    try{
        // get post and like ki id from request ki body
        // we have to delete it from like model and like array in post model
        const {post,like}=req.body;
        // find and delte from like colletion
        // in like collection find one which has both post and like id same find first one and delete it
        const deletedLike = await Like.findOneAndDelete({ post: post, _id: like });
        // upddte the post collection
        const updatedPost = await Post.findByIdAndUpdate(post , { $pull: { likes: deletedLike._id } }, { new: true }).populate("likes").exec();
        

        res.json({
            posts:updatedPost,
        });
    }
    
    catch(error){
        return res.status(500).json({
            message:"error while fetching all posts",
            message:error.message,
        })
    }
}

// exporting your controller

module.exports={likepost , unlikepost};

