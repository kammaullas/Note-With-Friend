import User from '../models/User.js'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'
dotenv.config()
function generateToken(id){
    return jwt.sign(
        {id},
        process.env.JWT_SECRET,
        {expiresIn:'1h'}
    )
}

export const register = async(req,res)=>{

    try{
        const {name, email, password} = req.body

        if(!name || !email || !password){
            return res.status(400).json("Missing Credentials!!, Please fill all the fields")
        }
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json("User Already exists!!")
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })
        const token = generateToken(user._id);
        return res.status(201).json({
            _id: user._id,
            name,
            email,
            token : token
        }
        )
    }
    catch(err){
        console.log(err)
        if (err.code === 11000) {
            return res.status(400).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Server error" });
    }
}

export const login = async(req,res)=>{
    try{
        const {email, password} = req.body

        if(!email || !password){
            return res.status(400).json({message:"Please fill all the required fields!!"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Invalid Credentials!!"})
        }
        const isMatch = await bcrypt.compare(password,user.password)
    if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}
//unknown revise below snippet
export const getMe = async (req, res) => {
    res.json(req.user);
};