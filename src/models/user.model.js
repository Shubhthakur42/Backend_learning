const bcrypt=require("bcrypt");
const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
  username:{
    type:String,
    required:true,
    trim:true
  },
  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
  },
  password:{
    type:String,
    required:true
  }
},{timestamps:true});

userSchema.pre('save',async function(){
  if(!this.isModified("password")) return;

  const hashedpassword=await bcrypt.hash(this.password,12);

  this.password=hashedpassword;
})

module.exports=mongoose.model('user',userSchema);
