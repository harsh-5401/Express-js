//import model

const Post=require("../model/postmodel")
const Comment=require("../model/commentmodel")

// bussiness logic

async function creatcomment(req,res){
    try{
        //creat entry in db using "save" function we can also using creat option
        // before using save function make sure object of comment is ready
        
        //fetch data first from req ki body
        const{post,user,body} =req.body;
        //creat new comment object using comment model
        const comment=new Comment({
            post,user,body
        });

        // save new comment to databse by using save function on created object
        const savedcomment=await comment.save();

        // find the post using ID , add new commment to the comment array in post model
        const updatedpost=await Post.findByIdAndUpdate(post , {$push:{comments:savedcomment._id} }, {new:true} )
           .populate("comments")// populate the comment array with comment document
           .exec();

           res.json({
            post:updatedpost,
           })
    }
    
    catch(error){
        return res.status(500).json({
            message:"error while creating object",
        })
    }
}

// exporting your controller

module.exports={creatcomment};

