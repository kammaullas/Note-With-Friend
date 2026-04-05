import mongoose from 'mongoose'


const roomSchema = mongoose.Schema({
    name : {
        type: String,
        required: true
    },
    hostId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required: true
    },
    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    shareCode: {
        type: String,
        unique: true,
        required: true
    }
},{timestamps: true})

const Room = mongoose.model("Room",roomSchema)
export default Room