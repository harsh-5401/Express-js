//import the model for controller

const Todo=require("../models/todo");

// define route handler

// when doing any database interraction use async function always 
async function creattodo(req,res){
    try{
        // extract title and description from request ki body
        const {title,description}=req.body;
        // creat a new todo object and insert in databsee
        const response=await Todo.create({title,description});
        //send a json response with success flag
        res.status(200).json(
            {
                success:true,
                data:response,
                message:"entry created succesfully"
            }
        );
    }

    catch(error) {
        console.error(error);
        console.log(error);
        res.status(500)
        .json(
            {
                success:false,
                data:"internal server error",
                message:error.message, 
            }
        );
    }

}
 
// exporting your controller

module.exports={creattodo};

