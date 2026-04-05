import { createContext, useEffect, useState } from 'react'
import API from '../api/axios.js'

export const AuthContext = createContext(); // ✅ FIX

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true) // ✅ ADD
    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
    }

    const login = (data) => {
        localStorage.setItem("token", data.token)
        setUser(data)
    }

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (token) {
            API.get('/auth/me')
                .then((res) => setUser(res.data))
                .catch(() => logout())
                .finally(() => setLoading(false)) // ✅ IMPORTANT
        } else {
            setLoading(false) // ✅ IMPORTANT
        }
    }, [])

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}