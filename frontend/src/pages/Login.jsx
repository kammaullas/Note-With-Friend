import {useState, useContext} from 'react'
import { AuthContext } from '../context/AuthContext'
import API from '../api/axios.js'
import {Link} from 'react-router-dom'

const Login = () =>{
    const {login} = useContext(AuthContext)
    
    const [form,setForm] = useState({
        email: "",
        password:""
    })
    const [error,setError] = useState("")

    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const res = await API.post('/auth/login',form)
            login(res.data)
        }
        catch(err){
            setError(err.response?.data?.message || "Login failed");
        }
    }

    return (
        <div
            style={{maxWidth:"400px",margin:"50px auto"}}
        >
            <h2>Login</h2>
            {error && <p style={{color:"red"}}>{error}</p>}

            <form onSubmit={handleSubmit}>
                <input 
                type="email"
                name="email"
                placeholder="Email" 
                value={form.email}
                onChange={handleChange}
                required
                />
                <br /> <br />

                <input 
                type="password"
                name="password"
                placeholder='Password'
                value={form.password}
                onChange={handleChange}
                required
                />
                <br /> <br />
                <button type='submit'>Login</button>
            </form>
            <p>Don’t have an account? <Link to="/register">Register</Link></p>
        </div>
    )
}

export default Login