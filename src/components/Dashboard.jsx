import React, {useState, useEffect, useMemo} from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import Modal from './Modal'
import useDebounce from '../hooks/useDebounce'
import { taskStorage } from '../utils/storage'
import { startCron } from '../utils/cron'

export default function Dashboard({onLogout}){
  const [tasks, setTasks] = useState(taskStorage.get())
  const [filter, setFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 400)
  const [editing, setEditing] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(()=> taskStorage.set(tasks), [tasks])

  useEffect(()=>{
    // start cron and clean on unmount
    const stop = startCron(()=>taskStorage.get())
    return stop
  }, [])

  function addOrUpdate(task){
    setTasks(prev => {
      const exists = prev.find(p=>p.id===task.id)
      if(exists) return prev.map(p=>p.id===task.id ? {...p, ...task} : p)
      return [task, ...prev]
    })
    setEditing(null)
    setShowModal(false)
  }

  function onDelete(id){
    if(!confirm('Delete this task?')) return
    setTasks(prev=>prev.filter(p=>p.id!==id))
  }

  function onToggle(id){
    setTasks(prev=>prev.map(p=> p.id===id ? {...p, completed: !p.completed} : p))
  }

  const filtered = useMemo(()=>{
    // Elastic search flow: partial substring, case-insensitive
    let list = [...tasks]
    if(filter==='Completed') list = list.filter(t=>t.completed)
    if(filter==='Pending') list = list.filter(t=>!t.completed)
    if(priorityFilter!=='All') list = list.filter(t=>t.priority===priorityFilter)
    if(debounced) {
      const q = debounced.toLowerCase()
      list = list.filter(t=> {
        return (t.title||'').toLowerCase().includes(q) || (t.description||'').toLowerCase().includes(q)
      })
    }
    return list
  }, [tasks, filter, priorityFilter, debounced])

  function startEdit(task){ setEditing(task); setShowModal(true) }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl">Tasks</h1>
          <div className="flex gap-2">
            <button onClick={()=>{sessionStorage.clear(); onLogout()}} className="px-3 py-1 border rounded">Logout</button>
            <button onClick={()=>{ setShowModal(true); setEditing(null) }} className="px-3 py-1 bg-sky-600 text-white rounded">New Task</button>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow mb-4">
          <div className="flex gap-2 mb-3">
            <input placeholder="Search tasks..." value={query} onChange={e=>setQuery(e.target.value)} className="flex-1 border p-2 rounded" />
            <select value={filter} onChange={e=>setFilter(e.target.value)} className="border p-2 rounded">
              <option>All</option>
              <option>Completed</option>
              <option>Pending</option>
            </select>
            <select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} className="border p-2 rounded">
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <TaskList tasks={filtered} onEdit={startEdit} onDelete={onDelete} onToggle={onToggle} />
        </div>

        <div className="text-sm text-slate-500">Total: {tasks.length} • Showing: {filtered.length}</div>
      </div>

      <Modal open={showModal} onClose={()=>setShowModal(false)}>
        <TaskForm onSave={addOrUpdate} editing={editing} onCancel={()=>setShowModal(false)} />
      </Modal>
    </div>
  )
}