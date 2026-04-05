import Note from '../models/Note.js'

export const getNote = async(req,res)=>{
    try{
        const {roomId} = req.params

        const note = await Note.findOne({roomId})

        if(!note){
            return res.status(404).json({message:"Note not found"})
        }
        res.status(200).json({note,message:"Notes fetched Successfully"})
    }
    catch(err){
        console.log(err)
        res.status(500).json("Server error!!")
    }
}

export const updateNote = async(req,res)=>{
    try{
        const {roomId} = req.params
        const {content} = req.body

        const note = await Note.findOne({roomId})
        if(!note){
            return res.status(404).json({message:"Note not found"})
        }
        note.content=content
        note.lastEditedBy=req.user._id
        await note.save()

        res.status(200).json({note,message:"Notes Updated!!"})
    }
    catch(err){
        console.log(err)
        res.status(500).meassage("Server error!!")
    }
}