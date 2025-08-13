// Express is a "framework" used to create "web-servers".
// Entry point of our Application. Here we will initialize our app.


//STEP - 1:
//firstly we have to create server, to listen our request:
//this "express" comes from the "node module" , that we got after "npm install express". 
const express  = require("express");


//STEP - 2:
//now for creating a web server.
// this "app" basically creates a new "web-server" using a express framework.
const app = express();


//STEP - 3:
// Now after creating "web-server" i have to "Listen" on some "PORT", so that anybody can "connect" with this server(or with us).
app.listen(3000, ()=>{
    console.log("Server is running on PORT 3000...")
});


// kuch listen karwane ka try karra hu.
app.use("/test",(req,res)=>{
    res.send("App listen karra hai");
});

app.use("/path" ,(req,res)=>{
    res.send("App listen karra hai , new path");
});

app.use("/path2" ,(req,res)=>{
    res.send("App listen karra hai , new path 2 bhi");
});
