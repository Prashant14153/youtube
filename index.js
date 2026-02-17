const { render } = require("ejs");
const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine','ejs');

app.get("/",(req,res)=>{
    fs.readdir(`./files`,(err,files)=>{
        console.log(files)
    res.render("index",{files:files});
})
})

app.post("/create",(req,res)=>{
    fs.writeFile(`./files/${req.body.title.split(",").join("")}.txt`,req.body.description,(err)=>{
        if(err){
            console.log(err);
        } else {
            res.redirect("/");
        }
    })
})

app.get("/file/:filename",(req,res)=>{
    fs.readFile(`./files/${req.params.filename.trim()}`,"utf-8",(err,data)=>{
       res.render('show', {fileName : req.params.filename, fileContent : data});
    })
})

app.get("/edit/:filename",(req,res)=>{
   res.render("edit")
})



app.listen(3000,function()
{
    console.log("Server is running on port 3000");
})