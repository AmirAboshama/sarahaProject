
import * as dbRepo from "../../DB/db.reprosotry.js"
import userModel from "../../DB/models/user.models.js"
import { TokenType } from "../../common/Enum/token.Enum.js"
import { decodeToken, generateToken, getSignature, vertifyToken } from "../../common/security/token.js"


export async function getAllUserById(paramsData) {
  const { userId } = paramsData

  const user = await dbRepo.findById({ model: userModel, id: userId })
  return user
}

export async function getAllUser(userData) {
 
  return userData
}


export async function renewToken(userData) {
    const {accessSigniture } =getSignature(userData.role)

  const newAccessToken = generateToken({
    Signiture: accessSigniture,
    options: {
      noTimestamp: true,
      subject: userData._id.toString(),
      expiresIn: 80 * 80,
      audience: [userData.role, TokenType.access],
    }

  })
  return newAccessToken
}