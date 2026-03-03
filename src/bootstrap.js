import {NODE_ENV,SERVER_PORT} from '../config/config.service.js'
import express from 'express'
import dbTestConnection from './DB/connection.js'
import { globalHandleFunction } from './common/Response/response.js'
import authRouter from "./modules/auth/auth.controller.js"
import userRouter from './modules/user/user.controller.js'
import cors from 'cors'
async function bootStrap (){
    const app =express()
    const port = SERVER_PORT  
    app.use(express.json(),cors())
    app.use("/auth",authRouter)
    app.use("/user",userRouter)


   await dbTestConnection()

    app.use(globalHandleFunction)




    app.listen(port ,()=>{
        console.log(`server is connected onport ${port}`)
    })
}
export default  bootStrap