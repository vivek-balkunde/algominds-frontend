import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormInput from '../../components/FormInput'
import { useAuth } from '../../context/AuthContext'
import { validateEmail, validatePassword } from '../../utils/validators'


export default function Register(){
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState(null)
const { register } = useAuth()
const nav = useNavigate()


const submit = async (e)=>{
e.preventDefault()
setError(null)
if(!name) return setError('Enter name')
if(!validateEmail(email)) return setError('Enter valid email')
if(!validatePassword(password)) return setError('Password at least 6 chars')
const res = await register({name, email, password})
if(!res.ok) setError(res.message)
else nav('/dashboard')
}


return (
<div className="max-w-md mx-auto mt-12">
<div className="bg-white p-8 rounded-2xl shadow">
<h2 className="text-2xl font-bold mb-4">Create account</h2>
<form onSubmit={submit} className="space-y-4">
<FormInput label="Full name" value={name} onChange={e=>setName(e.target.value)} />
<FormInput label="Email" value={email} onChange={e=>setEmail(e.target.value)} />
<FormInput label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
{error && <div className="text-red-500">{error}</div>}
<button className="w-full py-2 rounded-md bg-primary text-white">Create account</button>
</form>
</div>
</div>
)
}