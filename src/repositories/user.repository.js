const user=require("../models/user.model");

class UserRespository{
  constructor(){
    super(user);
  }

  async findByEmail(email){
    return this.model.findOne({email});
  }

  async create(data){
    return this.model.create(data);
  }

}