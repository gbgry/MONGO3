const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  console.log("connection successful");
}



app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

async function start() {
  await main();

  let chat1 = new Chat({
    from: "neha",
    to: "priya",
    msg: "send me your exam sheets",
    created_at: new Date(),
  });

  await chat1.save().then((res) => {
    console.log(res);
  });

  app.listen(8080, () => {
    console.log("server is listening on port 8080");
  });
}

app.get("/chats",async(req,res)=>{
  let chats =await Chat.find();
  console.log(chats);
  res.send("working");
});

app.get("/",(req,res)=>{
    res.send("root is working");
})

start().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});