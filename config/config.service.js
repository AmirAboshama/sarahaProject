import path from 'path'
import dotenv from 'dotenv'


export  const NODE_ENV=process.env.NODE_ENV

const envPath ={
    dev:path.resolve("./config/.env.dev"),
    prod:path.resolve("./config/.env.prod"),
}

dotenv.config({path:envPath[NODE_ENV||"dev"]})


export const SERVER_PORT=process.env.PORT || 3000
export const DB_URL_LOCAL=process.env.DB_URL_LOCAL || "http://localhost:3000"
 export const  SALT_ROUND=parseInt(process.env.PASSWORD_HASHING_SALT_ROUND)||12
 export const EMCRYPTION_KEY= process.env.EMCRYPTION_KEY 
 export const TOKEN_SEGNITURE_USER_ACCESS= process.env.TOKEN_SEGNITURE_USER_ACCESS 
 export const TOKEN_SEGNITURE_ADMIN_ACCESS= process.env.TOKEN_SEGNITURE_ADMIN_ACCESS 
 export const TOKEN_SEGNITURE_USER_REFRESH= process.env.TOKEN_SEGNITURE_USER_REFRESH 
 export const TOKEN_SEGNITURE_ADMIN_REFRESH= process.env.TOKEN_SEGNITURE_ADMIN_REFRESH 
 export const GOOGLE_CLIENT_ID= process.env.GOOGLE_CLIENT_ID 