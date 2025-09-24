import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'


export default function Navbar() {
    const { user, logout } = useAuth()
    const nav = useNavigate()


    return (
        <nav className="bg-white shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/dashboard" className="flex items-center gap-3">
                    <motion.div animate={{ rotate: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">L</motion.div>
                    <div>
                        <div className="text-lg font-semibold">LMS Creative</div>
                        <div className="text-xs text-gray-500">Modern learning experience</div>
                    </div>
                </Link>


                <div className="flex items-center gap-4">
                    <Link to="/books" className="text-sm">Books</Link>
                    <Link to="/assignments" className="text-sm">Assignments</Link>
                    <Link to="/events" className="text-sm">Events</Link>


                    {user ? (
                        <div className="flex items-center gap-3">
                            <div className="text-sm text-gray-700">Hi, {user.name}</div>
                            <button onClick={() => { logout(); nav('/login') }} className="px-3 py-1 rounded-md border">Logout</button>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login" className="px-3 py-1 rounded-md border">Login</Link>
                            <Link to="/register" className="px-3 py-1 rounded-md bg-primary text-white">Sign up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}