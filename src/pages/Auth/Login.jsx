import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormInput from '../../components/FormInput'
import { useAuth } from '../../context/AuthContext'
import { validateEmail } from '../../utils/validators'


export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const { login } = useAuth()
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault()
        setError(null)
        if (!validateEmail(email)) return setError('Enter valid email')
        const res = await login(email, password)
        if (!res.ok) setError(res.message)
        else nav('/dashboard')
    }


    return (
        <div className="max-w-md mx-auto mt-12">
            <div className="bg-white p-8 rounded-2xl shadow">
                <h2 className="text-2xl font-bold mb-4">Welcome back</h2>
                <form onSubmit={submit} className="space-y-4">
                    <FormInput label="Email" value={email} onChange={e => setEmail(e.target.value)} />
                    <FormInput label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                    {error && <div className="text-red-500">{error}</div>}
                    <button className="w-full py-2 rounded-md bg-primary text-white">Sign in</button>
                </form>
                <div className="text-sm text-gray-600 mt-3">Don't have an account? <Link to="/register" className="text-primary">Sign up</Link></div>
            </div>
        </div>
    )
}