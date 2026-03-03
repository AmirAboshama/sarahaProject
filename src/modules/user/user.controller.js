import express from 'express'
import {getAllUserById,getAllUser,renewToken} from './user.service.js'
import { successResponse } from '../../common/Response/response.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'
import { TokenType } from '../../common/Enum/token.Enum.js'
import { authrization } from '../../middleware/authrizathion.middleware.js'
import { RoleEnum } from '../../common/Enum/userEnum.js'

const userRouter =express.Router()

// userRouter.get('/',(req,res)=>res.send("user page "))
// userRouter.get('', async (req, res) => {
//   console.log(req.headers);
  
//   try {
//     const userId = req.params.id;
//     const user = await getAllUserById({userId});
//     return successResponse({ res, message: "User fetched successfully", data: user });
//   } catch (error) {
//     return res.status(error.cause?.statusCode || 500).json({ msg: "error", error: error.message });
//   }
// });
userRouter.get('/',authMiddleware(),authrization([RoleEnum.Admin]), async (req, res) => {
  console.log(req.user);
  
const result =await getAllUser(req.user)
return successResponse({res,statusCode:201,data:result})})


userRouter.post('/renew_token',authMiddleware(TokenType.refresh), async (req, res) => {
  console.log(req.headers);
  
const result =await renewToken(req.user)
return successResponse({res,statusCode:201,data:result})})

export default userRouter