import React, {useState, useEffect} from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import { session } from './utils/storage'

export default function App(){
  const [user, setUser] = useState(session.get('user'))

  useEffect(()=>{
    const u = session.get('user')
    setUser(u)
  }, [])

  if(!user) return <Login onLogin={(u)=>setUser(u)} />
  return <Dashboard onLogout={()=>setUser(null)} />
}