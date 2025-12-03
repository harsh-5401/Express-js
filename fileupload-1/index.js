const express=require("express");
const app=express();

require("dotenv").config();
const fileupload=require("express-fileupload");

//middlewares

app.use(express.json());
app.use(fileupload({useTempFiles : true, tempFileDir : '/tmp/'}));
// app.use(fileUpload);

// // import route and mount

const fileuploadroutes=require("./routes/fileuploadroutes");
app.use("/api/v1/upload" , fileuploadroutes);


app.listen(process.env.PORT, ()=>{
    console.log(`app is running at port ${process.env.PORT}`);
});



// // import databse

const dbConnect=require("./config/database");
dbConnect();

// // connect clodinary


const cloudinaryconnect = require("./config/cloudinary");
cloudinaryconnect();

// default route

app.get("/" , (req,res)=>{
    res.send("this is default route");
});


