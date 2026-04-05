import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
    name: {
        type : String,
        trim: true,
        required : true
    },
    email : {
        type : String,
        unique: true,
        lowercase: true,
        required: true
    },
    password : {
        type: String,
        minlength : 6,
        required: true
    }
},{timestamps: true})

const User = mongoose.model('User',userSchema)

export default User