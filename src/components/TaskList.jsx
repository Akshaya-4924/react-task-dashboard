import React from 'react'
import TaskItem from './TaskItem'

export default function TaskList({tasks, onEdit, onDelete, onToggle}){
  if(!tasks.length) return <div className="text-center text-slate-500">No tasks</div>
  return (
    <div className="grid gap-3">
      {tasks.map(t=> <TaskItem key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />)}
    </div>
  )
}