const express=require('express');
const app=express();
const connectDB=require("./src/config/db");
const port=process.env.PORT || 5000;
app.use((req,res,next)=>{
  console.log("Middleware 1");
  // next();
});
app.use((req,res,next)=>{
  console.log("Middleware 2");
  next();
});

app.get('/tasks',(req,res)=>{
  console.log("Route handler");
  res.send("Tasks fetched");
});

const startServer=async()=>{
  await connectDB();

  app.listen(port,()=>{
    console.log(`Server is running on port : ${port}`);
  });
};
startServer();
