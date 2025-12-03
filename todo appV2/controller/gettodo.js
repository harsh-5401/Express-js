//import the model for controller

const Todo=require("../models/todo");


// define route handler

// when doing any database interraction use async function always 
async function gettodo(req,res){
    try{
        //fetch all todo items from database
        const todos=await Todo.find({});  
        res.status(200).json(
            {
                success:true,
                data:todos,
                message:"entrire todo data is fetched",
            }
        )
    }

    catch(error) {
       console.log(error);
       console.error(error);
       res.status(500).json(
        {
            success:false,
            error:error.message,
            message:"server error",
        }
       )
    }
}

async function gettodobyid(req,res){
    try{
        //extract todo basis on id
        // getting id from paramters
        
        const id=req.params.id;
        const todo=await Todo.findById({_id:id});

        // data for given id not found
        if(!todo){
            //400 -> not found
            return res.status(400).json(
                {
                    success:false,
                    message:"no data found",
                }
            )
        }
        // if data for given id is found
        res.status(200).json(
            {
                success:true,
                data:todo,
                message: `Todo ${ids} data succesfully fetched`,
            }
        )
    }

    catch(error) {
        console.log(error);
        console.error(error);
        res.status(500).json(
         {
             success:false,
             error:error.message,
             message:"server error",
         }
        )
    }
}

 
// exporting your controller

module.exports={gettodo,gettodobyid};