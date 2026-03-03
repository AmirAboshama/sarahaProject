import express from 'express'
import {Login, signUp, signupWithGmail} from './auth.service.js'
import { successResponse } from '../../common/Response/response.js'

const authRouter =express.Router()

authRouter.get('/',(req,res)=>res.send("auth page "))

authRouter.post('/signup',async (req,res)=>{
    try {
        const newUser = await signUp(req.body)
        return successResponse({res,message:"user created successfully ",data:newUser})
    } catch (error) {
        return res.status(error.cause?.statusCode || 500).json({msg:"error",error:error.message})
    }
})
authRouter.post('/login',async (req,res)=>{
    try {
        const newUser = await Login(req.body,
            `${req.protocol}://${req.host}`
        )
        return successResponse({res,message:"user login successfully ",data:newUser})
    } catch (error) {
        return res.status(error.cause?.statusCode || 500).json({msg:"email or pass invaild",error:error.message})
    }
})


authRouter.post('/signup/gmail',async (req,res)=>{
    try {
        const {status,result} = await signupWithGmail(req.body.idToken)
        return successResponse({res,status,message:"user created successfully ",data:result})
    } catch (error) {
        return res.status(error.cause?.statusCode || 500).json({msg:"error",error:error.message})
    }
})


export default authRouter