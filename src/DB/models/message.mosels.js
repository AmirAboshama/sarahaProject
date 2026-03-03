import mongoose from "mongoose";


const messageSkema= new mongoose.Schema(
    {
content:{
            type:String,
            require:true
        },
        senderId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
        },
        receivererId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
        }

    },{
        timestamps:true
    }
)

const messageModel=mongoose.model("message",messageSkema)
export default messageModel