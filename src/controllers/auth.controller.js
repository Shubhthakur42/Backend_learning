// controllers/auth.controller.js
const asyncHandler=require("express-async-handler");
const authService=require("../services/auth.services");
const ApiResponse=require("../utils/apiResponse");

const registerUser=asyncHandler(async(req,res)=>{
  const {username, email, password }=req.body;
  const user=await authService.register({username,email,password});

  return res.status(201).json(new ApiResponse(201,user,"User Registered Successfully"));
});