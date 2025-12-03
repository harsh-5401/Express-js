//import the model for controller

const Todo=require("../models/todo");

async function deletetodo(req,res){
    
    try{
        // fectch id 
        const{id}=req.params;
        await Todo.findByIdAndDelete(id);
        res.json(
            {
                success:true,
                message:"delete succeafully",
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

module.exports={deletetodo};