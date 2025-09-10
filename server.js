const express=require("express");
const app=express();


app.use("/app",(req,res)=>{
    res.send("Hello from app");
})

app.use("/",(req,res)=>{
    res.send("Hello from loooo");
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})