import { RoleEnum } from "../common/Enum/userEnum.js";
import { forbidenExeption } from "../common/Response/response.js";


export function authrization(roles=[RoleEnum.User]){
return (req,res,next)=>{
  if(!roles.includes(req.user.role)){

    throw forbidenExeption("dont have access to api ")
    }
    next()
}

  
}