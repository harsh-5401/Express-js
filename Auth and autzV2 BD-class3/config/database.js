const mongoose=require("mongoose");

// load all env data into process object
require("dotenv").config(); 

function dbConnect() {
    mongoose.connect(process.env.URL1, {
        useNewUrlParser:true,
        useUnifiedTopology:true
    })
    .then(()=>console.log("Db connected succesfully"))
    .catch((error)=>{
        console.log("issue with db connection");
        console.error(error.message);
        // iska mtlb
        process.exit(1);
    });

}
 
module.exports=dbConnect;