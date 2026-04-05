import Room from '../models/Room.js'
import Note from '../models/Note.js'
const generateCode = ()=>{
    return Math.random().toString(36).substring(2,8).toUpperCase()
}

export const createRoom = async(req,res)=>{
    try{
        const {name} = req.body

        if(!name){
            return res.status(400).json({ message: "Room name is required" });
        }
        const shareCode = generateCode()

        const room = await Room.create({
            name,
            hostId: req.user._id,
            members:[req.user._id],
            shareCode
        })

        await Note.create({
            roomId: room._id,
            content:"",
            lastEditedBy: req.user._id
        })
        res.status(201).json(room);
    }
    catch(err){
        console.log(err)
    }
}
export const joinRoom = async(req,res)=>{
    try{
        const {shareCode} = req.body

        const room = await Room.findOne({shareCode})

        if(!room){
            return res.status(404).json({message:"Room Not Found"})
        }

        if(!room.members.some(member => member.toString() === req.user._id.toString())){
            room.members.push(req.user._id)
            await room.save()
        }

        res.status(200).json(room)
    }
    catch(err){
        console.log(err)
        return res.res.status(500).json({ message: "Server error" });
    }
}

export const getUserRooms = async (req, res) => {
    try {
        const rooms = await Room.find({
            members: req.user._id
        });

        res.json(rooms);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};