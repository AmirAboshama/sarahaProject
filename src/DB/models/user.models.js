import mongoose from "mongoose";
import { GenderEnum, RoleEnum ,Provider} from "../../common/Enum/userEnum.js";

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required:function(){
        return this.Provider==Provider.System
      }
    },
phone:{
type:String,
require:true
},
role:{
type:String,
enum:Object.values(RoleEnum),
default:RoleEnum.User

},
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default:GenderEnum.Male
    },

    DOB: Date,

    confirmEmail: {
      type: Boolean,
      default: false
    },
    provider:{
        type: String,
enum:Object.values(Provider),
default:Provider.System
    },profilePic:String,
  },
  { timestamps: true }
);

const userModel = mongoose.model("User", userSchema);

export default userModel;