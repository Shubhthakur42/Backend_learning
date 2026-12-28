// app.js
const express=require("express");
const authRouter=require("./routes/auth.routes");
const app=express();

app.use(express.urlencoded.encoded({extended:true}));
app.use(express.json());

app.use("/api/v1/auth",authRouter);

module.exports=app;