const express=require('express');
const app=express();

//load config from env file
require("dotenv").config();

//use port from env file if not avaliable use 4000
const port= process.env.PORT|| 4000;

//middleware to parse json body

app.use(express.json());

//import routes for todo api

const todoroutes=require("./routes/todos")

//mount the todo api routes
app.use("/api/v1",todoroutes);
 
// start server
app.listen(port,()=>{
    console.log(`server started succesfully at ${port}`);
});

//connect databse

const dbConnect=require("./config/databse")
dbConnect();

//default route
// your choice if created you can see something even if no default 
// post require on api will still work

app.get("/" , (request,response)=>{
    response.send(`<h1>this is home page</h1>`);
})




