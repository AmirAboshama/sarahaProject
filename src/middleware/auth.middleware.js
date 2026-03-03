import { TokenType } from "../common/Enum/token.Enum.js"
import { unauthourizedExeption,conflictException } from "../common/Response/response.js"
import { decodeToken, getSignature, vertifyToken } from "../common/security/token.js"
import * as dbRepo from "../DB/db.reprosotry.js"
import userModel from "../DB/models/user.models.js"
export  function authMiddleware (tokenTypeParam=TokenType.access){
   return async (req, res, next)=>{
  const { authorization } = req.headers
const [bearerKey,Token]=authorization.split(' ')
if(bearerKey!="Bearer" ){
    throw conflictException("not match BearerKey")
}
console.log(authorization);

const decodedToken = decodeToken(Token)
const [userRole, tokenType] = decodedToken.aud
if (tokenType !== tokenTypeParam) {
    throw conflictException(" invalid req token type ")
  }
  let {accessSigniture ,refreshsigniture} =getSignature(userRole)
  
  console.log(decodedToken)
  const virtfiyToken = vertifyToken({token:Token,Signiture:tokenTypeParam === TokenType.access?accessSigniture:refreshsigniture})

  const user = await dbRepo.findById({ model: userModel, id: virtfiyToken.sub });
  if (!user) {
    return unauthourizedExeption("cant found .signuo again")
  }
  console.log(user);
  req.user=user
  next();
    }
}