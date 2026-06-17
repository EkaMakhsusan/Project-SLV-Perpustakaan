const express = require("express");

const app = express();

app.use(express.json());

let books = [];

app.get("/books",(req,res)=>{
    res.json(books);
});

app.post("/books",(req,res)=>{
    books.push(req.body);
    res.json({
        message:"Buku ditambahkan"
    });
});

app.listen(3002,()=>{
    console.log("Book Service berjalan");
});