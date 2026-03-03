import { conflictException, notFoundPage } from "../../common/Response/response.js"
import userModel from "../../DB/models/user.models.js"
import * as dbRepo from "../../DB/db.reprosotry.js"
import { EMCRYPTION_KEY, GOOGLE_CLIENT_ID, SALT_ROUND} from "../../../config/config.service.js"
import { comareOperation, hashOperation } from "../../common/security/hash.js"
import CryptoJS   from "crypto-js";
import { TokenType } from "../../common/Enum/token.Enum.js"
import { generateAccessAndRefreshToken, generateToken, getSignature } from "../../common/security/token.js"
   import {OAuth2Client} from 'google-auth-library';
import { Provider } from "../../common/Enum/userEnum.js"

export async function signUp(bodyData){

      const {email}= bodyData
      const user = await dbRepo.findOne({model:userModel,filter:{email},select:"email"})
      if(user){
       throw conflictException({msg:"email elrady exist"})
      }
console.log("PASSWORD =>", bodyData.password)

bodyData.password = await hashOperation({
  plainText: bodyData.password,
  rounds: SALT_ROUND
})

     const  phoneencryption = CryptoJS.AES.encrypt(bodyData.phone, EMCRYPTION_KEY).toString();
      bodyData.phone=phoneencryption



      const result = await dbRepo.create({model:userModel,insertedData:bodyData,})
      return result

}

//////////////////signUp////////////////////////////////////////////////////////////////////////



export async function Login(bodyData,url){
 const {email,password}=bodyData

 const  user=await dbRepo.findOne({model:userModel,filter:{email}})

  if(!user){
       throw notFoundPage({msg:"invaild data"})
      }
      const ispassValid = await comareOperation({ plainText: password, hashValue: user.password })

if(!ispassValid){
       throw notFoundPage({msg:"this pass  wrong"})
}



   return {status: 201,result:generateAccessAndRefreshToken(user)};

}

//////////////////Login////////////////////////////////////////////////////////////////////////
async function verifyGoogleToken(idToken){
      

const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
      idToken,
      audience: GOOGLE_CLIENT_ID
  });
  const payload = ticket.getPayload();
return payload
}
//////////////////////////////////////////////verifyGoogleToken////////////////////////////////////////////
export async function loginWithGmail(idToken){
const payload=await verifyGoogleToken(idToken)

if(!payload.email_verified){
      throw conflictException('email is not exist ')
}

   const user = await dbRepo.findOne({
      model: userModel,
      filter: { email: payload.email,provider:Provider.Google }
   });

   if(!user){
     return signupWithGmail(idToken)
   }


 
    return generateAccessAndRefreshToken(user)
   
}

//////////////////////loginWithGmail//////////////////////////////////////////////////////////////

export async function signupWithGmail(idToken){


   const payloadGoogleToken = await verifyGoogleToken(idToken);

   if (!payloadGoogleToken.email_verified){
      throw conflictException({ msg: 'email must be verified' });
   }

   const user = await dbRepo.findOne({
      model: userModel,
      filter: { email: payloadGoogleToken.email }
   });

   if (user) {

      if (user.provider === Provider.System){
         throw conflictException({
            msg: 'account already exists, login using email & password'
         });
      }

      return {status:200,result:await loginWithGmail(idToken)};
   }

   const newUser = await dbRepo.create({
      model: userModel,
      insertedData:{
         email: payloadGoogleToken.email,
         userName: payloadGoogleToken.name,
         profilePic: payloadGoogleToken.picture,
         confirmEmail:true,
         provider: Provider.Google,
      }
   });
   return {status: 201,result:generateAccessAndRefreshToken(newUser)};
} 

//////////////////////signupWithGmail//////////////////////////////////////////////////////////////

