import React, {useState} from 'react'
import { session } from '../utils/storage'

export default function Login({onLogin}){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password) return setErr('Email and password required')
    // store session (simple)
    session.set('user', { email })
    onLogin({ email })
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="bg-white p-6 rounded shadow w-full max-w-md" onSubmit={handleSubmit}>
        <h2 className="text-2xl mb-4">Login</h2>
        {err && <div className="text-red-500 mb-2">{err}</div>}
        <label className="block mb-2">Email
          <input className="w-full border p-2 rounded mt-1" value={email} onChange={e=>setEmail(e.target.value)} />
        </label>
        <label className="block mb-2">Password
          <input type="password" className="w-full border p-2 rounded mt-1" value={password} onChange={e=>setPassword(e.target.value)} />
        </label>
        <button className="w-full bg-sky-600 text-white py-2 rounded mt-3">Login</button>
      </form>
    </div>
  )
}