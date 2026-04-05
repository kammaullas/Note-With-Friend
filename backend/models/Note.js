import mongoose from "mongoose";

const noteSchema = mongoose.Schema({
    roomId : {
        type: mongoose.Schema.Types.ObjectId,
        ref : "Room",
        required: true
    },
    content : {
        type: String,
        default: ""
    },
    lastEditedBy : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    tags: [
        {type : String}
    ]

},{timestamps:true})

const Note = mongoose.model("Note",noteSchema)
export default Note