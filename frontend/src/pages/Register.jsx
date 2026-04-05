import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
const Register = () => {
    const {login} = useContext(AuthContext)
    const [error,setError] = useState('')
    const [form, setForm] = useState({
        name:"",
        email:"",
        password:""
    })
    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit = async(e) =>{
        e.preventDefault()
        try{
            const res = await API.post('/auth/register',form)
            login(res.data)
        }
        catch(err){
            setError(err.response?.data?.message || "Register failed");
        }
    }
    return (
        <div
            style={{ maxWidth: "400px", margin: "50px auto" }}
        >
            <h2>Register</h2>
            {error && <p style={{color:"red"}}>{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                />
                <br /> <br />
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />
                <br /> <br />
                <input
                    type="text"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                />
                <br /> <br />

                <button type="submit">Register</button>
            </form>
            <p>
                Already have an account? <Link to='/login'>Login</Link>
            </p>
        </div>
    )
}

export default Register