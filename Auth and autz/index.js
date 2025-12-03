const express=require("express");
const app=express();

require("dotenv").config();

app.use(express.json());

// import route
const userroute=require("./routes/loginANDsignuproutes");
app.use("/api/v1" , userroute);


app.listen(process.env.PORT, ()=>{
    console.log("app started succesfully at 3000");
});

// import databse

const dbConnect=require("./config/database");
dbConnect();
// default route

app.get("/" , (req,res)=>{
    res.send("this is home page");
});


