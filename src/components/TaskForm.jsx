import React, {useState, useEffect} from 'react'

export default function TaskForm({onSave, editing, onCancel}){
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')
  const [err, setErr] = useState('')

  useEffect(()=>{
    if(editing){
      setTitle(editing.title)
      setDesc(editing.description)
      setPriority(editing.priority)
      setDueDate(editing.dueDate)
    }
  }, [editing])

  function clear(){ setTitle(''); setDesc(''); setPriority('Medium'); setDueDate(''); setErr('') }

  function submit(e){
    e && e.preventDefault()
    if(!title || !dueDate) return setErr('Title and Due date required')
    const payload = {
      id: editing?.id || Date.now().toString(),
      title, description: desc, priority, dueDate, completed: editing?.completed || false
    }
    onSave(payload)
    clear()
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      {err && <div className="text-red-500 mb-2">{err}</div>}
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="w-full border p-2 rounded mb-2" />
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} className="w-full border p-2 rounded mb-2" />
      <div className="flex gap-2 mb-2">
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="border p-2 rounded">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="border p-2 rounded" />
      </div>
      <div className="flex gap-2">
        <button className="bg-green-600 text-white px-4 py-2 rounded">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>}
      </div>
    </form>
  )
}