const mongoose=require("mongoose");

const userdataschema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },

        email:{
            type:String,
            required:true,
            trim:true
        },

        password:{
            type:String,
            required:true
            
        },
        role:{
            type:String,
            // role can be any of these three values
            enum:["admin" , "student" , "visitor"]
        }

    }
);

module.exports=mongoose.model("userschema" , userdataschema );