const express = require("express");

const app = express();

app.use(express.json());

let users = [];

app.get("/users",(req,res)=>{
    res.json(users);
});

app.post("/register",(req,res)=>{
    users.push(req.body);
    res.json({
        message:"User berhasil dibuat"
    });
});

app.listen(3001,()=>{
    console.log("User Service berjalan");
});