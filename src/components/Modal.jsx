import React from 'react'

export default function Modal({open, onClose, children}){
  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-4 w-full max-w-lg">
        <button className="text-sm text-slate-500 mb-2" onClick={onClose}>Close</button>
        {children}
      </div>
    </div>
  )
}