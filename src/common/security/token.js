import { TOKEN_SEGNITURE_ADMIN_ACCESS, TOKEN_SEGNITURE_ADMIN_REFRESH, TOKEN_SEGNITURE_USER_ACCESS, TOKEN_SEGNITURE_USER_REFRESH } from "../../../config/config.service.js";
import { TokenType } from "../Enum/token.Enum.js";
import { RoleEnum } from "../Enum/userEnum.js";
import jwt from "jsonwebtoken"

export function getSignature(role=RoleEnum.User){
     let refreshsigniture = "";
     let accessSigniture="";
      switch (role) {
        case RoleEnum.User:
          refreshsigniture = TOKEN_SEGNITURE_USER_REFRESH
          accessSigniture=TOKEN_SEGNITURE_USER_ACCESS
          break;
    
    
        case RoleEnum.Admin:
          refreshsigniture = TOKEN_SEGNITURE_ADMIN_REFRESH
          accessSigniture=TOKEN_SEGNITURE_ADMIN_ACCESS
          break;
      }
      return {accessSigniture,refreshsigniture}
}

export function generateToken({paylood={},Signiture,options={}}){
  
 return  jwt.sign(paylood,Signiture,options);
}
export function vertifyToken({token,Signiture}){
  
 return  jwt.verify(token,Signiture);
}
export function  decodeToken(token){
  
 return  jwt.decode(token);
}

export function generateAccessAndRefreshToken(user){
   const { accessSigniture, refreshsigniture } = getSignature(user.role);  
  console.log(user.role);
  console.log({
    accessSigniture,
    refreshsigniture
  });
  
  const accesToken =generateToken({Signiture:accessSigniture,
        options:{
                    noTimestamp:true,
        subject: user._id.toString(), 
        expiresIn:80*80,
        audience:[user.role,TokenType.access],
        }
  
  })
  const refreshToken=generateToken({Signiture:refreshsigniture,
        options:{
       noTimestamp:true,
        subject: user._id.toString(), 
        expiresIn:"1y",
        audience:[user.role,TokenType.refresh],
        }
  
  })
  return {accesToken,refreshToken}
}