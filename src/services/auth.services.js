const UserRepository=require("../repositories/user.repository");
const ApiError=require("../utils/apiError");
class AuthService{
  async register({username,email,password}){
    const existEmail=await UserRepository(email);

    if(existEmail){
      throw new ApiError(409,"User with this Email already exist");
    }
    const user=await UserRepository.create({username,email,password});
    return user;
  }

}