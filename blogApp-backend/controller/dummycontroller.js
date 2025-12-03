const express=require("express");

function dummyroute(req,res){
    res.send("this is dummy page")
}

module.exports={dummyroute};