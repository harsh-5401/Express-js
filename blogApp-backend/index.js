const express=require("express");
const app= express();

// starting model
const postmodel=require("./model/postmodel")
const commentmodel=require("./model/commentmodel")
const likemodel=require("./model/likemodel")

require("dotenv").config();
const port=process.env.port || 4000;

// middle ware
app.use(express.json());

// import routes
const blogroutes=require("./routes/postroutes");

// mount routes
app.use("/api/v1" , blogroutes);

// connect to db
const dbConnect=require("./config/database")
dbConnect();

// start server
app.listen(port, ()=>{
    console.log(`app is runnung succesfully at port ${port}`);
});


// default route

app.get("/" , (req,res)=>{
    res.send("this is home page guys");
});


