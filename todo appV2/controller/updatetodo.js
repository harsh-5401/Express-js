//import the model for controller

const Todo=require("../models/todo");

async function updatetodo(req,res){
    
    try{
        // fectch id 
        const{id}=req.params;
        const {title,description}=req.body;
        const todo=await Todo.findByIdAndUpdate(
            // update for _id=id
            {_id:id},
            // what need to update
            {title,description,updatedAt:Date.now()}
        )

        res.status(200).json(
            {
                success:true,
                data:todo,
                message:"Updated succesfully",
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

module.exports={updatetodo};