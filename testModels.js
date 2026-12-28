const mongoose=require("mongoose");
const User=require("./src/models/user.model");
const Task=require("./src/models/task.model");
const connectDB=require("./src/config/db");
const dotenv=require("dotenv").config();

async function run(){
  try{
    await connectDB();

    // create a user
    const user=new User({
      username:"Anaya",
      email:"anaya@gmail.com",
      password:"123@@@Anaya"
    });

    //save the user
    const saveduser=await user.save();
    console.log("Saved data is: ",saveduser._id);

    const foundAll=await User.find();
    console.log("This is all users:",foundAll);
    
    //fetch that user is using user.findOne();
    const foundUser= await User.findOne({email:"abc@gmail.com"});
    console.log("Fetched User is: ",foundUser);

    const foundById=await User.findById("6b30c55c0a2917f76f102911");
    console.log("Id is: ",foundById);

    // Create a task for the fetched user
    const newTask = new Task({
      title: "Learn Express.js",
      description: "Understand Mongoose relationships",
      status: "pending",
      dueDate: new Date(),
      user: foundUser._id
    });

    // Save task
    const savedTask = await newTask.save();
    console.log("Saved Task:", savedTask);

    // Fetch task
    const fetchedTask = await Task.findById(savedTask._id).populate("user");
    console.log("Fetched Task:", fetchedTask);

  }catch(error){
    console.error("Model Test failed",error);
  }
  finally{
    await mongoose.connection.close();
  }
}
run();