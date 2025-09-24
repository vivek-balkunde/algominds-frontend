import React, { createContext, useContext, useEffect, useState } from 'react'


export const AuthProvider = ({children}) =>{
const [user, setUser] = useState(()=> mockApi.getCurrentUser())
const [loading, setLoading] = useState(false)


useEffect(()=>{
// ensure mock DB exists
mockApi.seedIfEmpty()
},[])


const login = async (email, password) =>{
setLoading(true)
try{
const u = await mockApi.login(email, password)
setUser(u)
setLoading(false)
return { ok: true }
}catch(err){
setLoading(false)
return { ok:false, message: err.message }
}
}


const register = async (payload)=>{
setLoading(true)
try{
const u = await mockApi.register(payload)
setUser(u)
setLoading(false)
return { ok: true }
}catch(err){
setLoading(false)
return { ok:false, message: err.message }
}
}


const logout = () =>{
mockApi.logout()
setUser(null)
}


return (
<AuthContext.Provider value={{user, login, register, logout, loading}}>
{children}
</AuthContext.Provider>
)
}


export const useAuth = ()=> useContext(AuthContext)