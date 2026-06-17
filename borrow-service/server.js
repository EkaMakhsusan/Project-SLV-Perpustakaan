const express = require("express");

const app = express();

app.use(express.json());

let borrowings = [];

app.get("/borrow",(req,res)=>{
    res.json(borrowings);
});

app.post("/borrow",(req,res)=>{

    borrowings.push(req.body);

    res.json({
        message:"Peminjaman berhasil"
    });

});

app.listen(3003,()=>{
    console.log("Borrow Service berjalan");
});