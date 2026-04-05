import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room",
        required: true
    },
    user: {
        _id: String,
        name: String
    },
    message: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("Chat", chatSchema);