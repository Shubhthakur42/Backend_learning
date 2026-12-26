const mongoose=require("mongoose");

const taskSchema=mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  description:{
    type:String,
  },
  status:{
    type:String,
    enum:['pending','completed']
  },
  dueDate:{
    type:Date
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'user'
  }
},{timestamps:true});
module.exports=mongoose.model('task',taskSchema);