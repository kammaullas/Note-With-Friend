import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'

import authRoutes from './routes/auth.js'
import roomRoutes from './routes/room.js'
import noteRoutes from "./routes/note.js";
import Chat from "./models/Chat.js";
import chatRoutes from "./routes/chat.js";

import http from 'http'
import {Server} from "socket.io"


dotenv.config()
connectDB()

const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/auth',authRoutes)
app.use('/api/rooms',roomRoutes)
app.use('/api/notes',noteRoutes)
app.use("/api/chat", chatRoutes);

const server = http.createServer(app)

const io = new Server(server,{
    cors:{
        origin:"*"
    }
})
const roomUsers = new Map(); // roomId → [users]
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("doc:change", ({ roomId, content }) => {
        console.log("Received change:", roomId);

        socket.to(roomId).emit("doc:change", content);
    });
    socket.on("join-room", ({ roomId, user }) => {
        socket.join(roomId);

        // Get existing users
        let users = roomUsers.get(roomId) || [];

        // Add user if not exists
        if (!users.find(u => u._id === user._id)) {
            users.push(user);
        }

        roomUsers.set(roomId, users);

        // Broadcast updated users list
        io.to(roomId).emit("room:users", users);

        // Store for disconnect
        socket.roomId = roomId;
        socket.user = user;
    });

    socket.on("chat:message", async ({ roomId, message, user }) => {

        const newMessage = await Chat.create({
            roomId,
            message,
            user
        });

        io.to(roomId).emit("chat:message", newMessage);
    });
    socket.on("disconnect", () => {
        const { roomId, user } = socket;

        if (roomId && user) {
            let users = roomUsers.get(roomId) || [];

            users = users.filter(u => u._id !== user._id);

            roomUsers.set(roomId, users);

            io.to(roomId).emit("room:users", users);
        }

        console.log("User disconnected");
    });
});


const PORT = process.env.PORT || 5001


server.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`)
})