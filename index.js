const express = require("express");
const app = express();
const path = require("path");
const Chat = require("./models/chat");




app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");



chat1.save().then((res)=>{console.log(res);})

app.get("/chats",async(req,res)=>{
  let chats =await Chat.find();
  console.log(chats);
  res.send("working");
});

app.get("/",(req,res)=>{
    res.send("root is working");
})

app.listen(8080,()=>{
    console.log("server is listening on port 8080")
})