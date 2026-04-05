import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();
    const {user,logout} = useContext(AuthContext)
    const [rooms, setRooms] = useState([])
    const [roomName, setRoomName] = useState("")
    const [joinCode, setJoinCode] = useState("")

    useEffect(()=>{
        const fetchRooms = async()=>{
            try{
                const res = await API.get("/rooms")
                setRooms(res.data)
            }
            catch(err){
                console.log(err)
            }
        }
        fetchRooms()
    },[])

    const createRoom = async()=>{
        try{
            const res = await API.post('/rooms',{name:roomName});
            setRooms([...rooms,res.data])
            setRoomName("")
        }
        catch(err){
            console.log(err)
        }
    }
    const joinRoom = async()=>{
        try{
            const res = await API.post('/rooms/join',{shareCode:joinCode})
            setRooms([...rooms,res.data])
            setJoinCode('')
        }
        catch(err){
            console.log(err)
        }
    }
    return (
        <div 
            style={{padding : '20px'}}
        >
            <h2>Welocme, {user.name}</h2>
            <button onClick={logout}>Logout</button>
            <hr />

            <h3>Create Room</h3>
            <input 
                value={roomName}
                onChange={(e)=>setRoomName(e.target.value)}
                placeholder="Room Name"
            />
            <button onClick={createRoom}>Create</button>
            <hr />
            <h3>Join Room</h3>
            <input 
                value={joinCode}
                onChange={(e)=>setJoinCode(e.target.value)}
                placeholder="Enter shared code"
            />
            <button onClick={joinRoom}>Join/</button>
            <hr />
            <h3>Your Rooms</h3>
            {console.log("Rooms:", rooms)}
            <ul>
                {rooms.map((room)=>(
                    <li key={room._id} onClick={() => navigate(`/room/${room._id}`)} style={{ cursor: "pointer" }}>
                        {room.name} ({room.shareCode})
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Dashboard