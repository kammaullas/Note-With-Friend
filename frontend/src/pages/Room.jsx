import {useState, useEffect, useRef} from 'react'
import {useParams} from 'react-router-dom'
import API from '../api/axios.js'
import socket from '../socket/socket.js'
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


const Room = () =>{
    const chatEndRef = useRef(null);
    const { user } = useContext(AuthContext);
    const {roomId} = useParams()
    const [users, setUsers] = useState([]);
    const [content, setContent] = useState("")
    const [loading,setLoading] = useState(true)
    const saveTimeout = useRef(null);
    const [status, setStatus] = useState("");
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    useEffect(() => {
    socket.on("room:users", (usersList) => {
        setUsers(usersList);
    });

    return () => socket.off("room:users");
}, []);

    useEffect(() => {
        const handleMessage = (msg) => {
            setMessages((prev) => {
                if (prev.some((m) => m._id === msg._id)) return prev;
                return [...prev, msg];
            });
        };

        socket.on("chat:message", handleMessage);

        return () => socket.off("chat:message", handleMessage);
    }, []);

useEffect(() => {
        const fetchChats = async () => {
            setMessages([]);

            const res = await API.get(`/chat/${roomId}`);
            setMessages(res.data);
        };

        fetchChats();
    }, [roomId]);

    useEffect(() => {
    socket.emit("join-room", {
        roomId,
        user: {
            _id: user._id,
            name: user.name
        }
    });
}, [roomId,user]);

    useEffect(() => {
        if (content === undefined) return;

        // Clear previous timer
        if (saveTimeout.current) {
            clearTimeout(saveTimeout.current);
        }

        // Set new timer
        saveTimeout.current = setTimeout(() => {
            saveNote();
        }, 2000); // 2 seconds delay

        return () => clearTimeout(saveTimeout.current);

    }, [content]);


    useEffect(()=>{
        socket.on("doc:change",(newContent)=>{
            setContent(newContent)
        })
        return ()=>{
            socket.off("doc:change")
        }
    },[])

    useEffect(()=>{
        const fetchNote = async()=>{
            try{
                const res = await API.get(`/notes/${roomId}`)
                setContent(res.data.note.content)
            }
            catch(err){
                console.log(err)
            }
            finally{
                setLoading(false)
            }
        }
        fetchNote()
    },[roomId])

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest" // 🔥 IMPORTANT
        });
    }, [messages]);

    const sendMessage = () => {
        if (!input.trim()) return;

        socket.emit("chat:message", {
            roomId,
            message: input,
            user: {
                _id: user._id,
                name: user.name
            }
        });

        setInput("");
    };

    const saveNote = async () => {
        try {
            setStatus("Saving...");

            await API.put(`/notes/${roomId}`, { content });

            setStatus("Saved ✅");

            setTimeout(() => setStatus(""), 2000);

        } catch (err) {
            setStatus("Error ❌");
        }
    };
    if(loading) return <p>Loading.....</p>
    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>

    {/* 🔹 Header */}
    <div style={{
        padding: "10px",
        borderBottom: "1px solid #ccc",
        display: "flex",
        justifyContent: "space-between",

    }}>
        <h3>Room Editor</h3>

        {/* Users */}
        <div style={{ display: "flex", gap: "10px" }}>
            {users.map((u) => (
                <div
                    key={u._id}
                    style={{
                        padding: "5px 10px",
                        background: "#ddd",
                        borderRadius: "20px"
                    }}
                >
                    {u.name}
                </div>
            ))}
        </div>
    </div>

    {/* 🔹 Main Area */}
    <div style={{ flex: 1, display: "flex" }}>

        {/* 📝 Editor */}
        <div style={{ flex: 3, padding: "20px" }}>
            <p style={{ color: "green" }}>{status}</p>

            <ReactQuill
                value={content}
                onChange={(value, delta, source) => {
                    setContent(value);

                    if (source === "user") {
                        socket.emit("doc:change", {
                            roomId,
                            content: value
                        });
                    }
                }}
                style={{ height: "80%" }}
            />
        </div>

        {/* 💬 Chat Sidebar */}
        <div style={{
            flex: 1,
            borderLeft: "1px solid #ccc",
            display: "flex",
            flexDirection: "column",
            height: "100%" // 🔥 ADD THIS
        }}>

            {/* Chat Messages */}
            <div style={{
                flex: 1,
                overflowY: "auto",
                padding: "10px",
                height: "0" // 🔥 IMPORTANT FIX
            }}>
                {messages.map((msg) => (
                    <div key={msg._id} style={{ marginBottom: "10px" }}>
                        <strong>{msg.user.name}</strong>: {msg.message}
                        <div style={{ fontSize: "10px", color: "gray" }}>
                            {new Date(msg.createdAt).toLocaleTimeString()}
                        </div>
                    </div>
                ))}
            </div>
            <div ref={chatEndRef}></div>
            {/* Chat Input */}
            <div style={{ padding: "10px", borderTop: "1px solid #ccc" }}>
                <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type message..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                style={{ width: "100%", padding: "8px" }}
            />

                <button onClick={sendMessage}>Send</button>
            </div>
        </div>

    </div>
</div>
    )
}
export default Room