// we can also creat schema using moongoose as well
const mongoose=require("mongoose");

const todoschema=new mongoose.Schema(
    {
        title:{
            type:String,
            maxlength:50,
            required:true,
        },

        description:{
            type:String,
            maxlength:50,
            required:true,
        },

        createdAt:{
            type:Date,
            required:true,
            default:Date.now()
        },

        updatedAt:{
            type:Date,
            required:true,
            default:Date.now()
        }
    }
)

//exporting model
// anyone can access this model with name Todo

module.exports=mongoose.model("Todo" , todoschema);