
import {compare, hash } from "bcrypt"
import { SALT_ROUND } from "../../../config/config.service.js"

export async function hashOperation({plainText,rounds=SALT_ROUND}){
  const result=  await hash(plainText,rounds)
        return result

}

export async function comareOperation({plainText,hashValue}){
    const result= await compare(plainText,hashValue)
    return result
}