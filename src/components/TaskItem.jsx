import React from 'react'

export default function TaskItem({task, onEdit, onDelete, onToggle}){
  return (
    <div className="bg-white p-3 rounded shadow flex items-start justify-between">
      <div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={task.completed} onChange={()=>onToggle(task.id)} />
          <h3 className={`font-semibold ${task.completed? 'line-through text-slate-400':''}`}>{task.title}</h3>
          <span className={`ml-2 text-xs px-2 py-1 rounded ${task.priority==='High' ? 'bg-red-200 text-red-700' : task.priority==='Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>{task.priority}</span>
        </div>
        <p className="text-sm text-slate-600">{task.description}</p>
        <div className="text-xs text-slate-500 mt-1">Due: {task.dueDate}</div>
      </div>
      <div className="flex flex-col gap-2">
        <button onClick={()=>onEdit(task)} className="text-sm px-2 py-1 border rounded">Edit</button>
        <button onClick={()=>onDelete(task.id)} className="text-sm px-2 py-1 border rounded text-red-600">Delete</button>
      </div>
    </div>
  )
}