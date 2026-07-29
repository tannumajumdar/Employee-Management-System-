import React, { useState } from 'react'
import { useApp } from '../../Context/AppContext'

const STATUS_BADGE = {
  pending:  'bg-amber-400/15   border border-amber-400/25   text-amber-300',
  active:   'bg-emerald-400/15 border border-emerald-400/25 text-emerald-300',
  rejected: 'bg-rose-400/15    border border-rose-400/25    text-rose-300',
}

const STATUS_ICON  = { pending: '⏳', active: '🔄', rejected: '❌' }
const STATUS_LABEL = { pending: 'Pending', active: 'In Progress', rejected: 'Rejected' }

const TaskCard = ({ task, employeeId, showActions }) => {
  const { updateTaskStatus, showToast } = useApp()
  const [exiting, setExiting] = useState(false)

  const handleAction = (newStatus) => {
    setExiting(true)
    setTimeout(() => {
      updateTaskStatus(employeeId, task.id, newStatus)
      if (newStatus === 'active') {
        showToast('success', 'Task Accepted!', `"${task.title}" is now In Progress.`)
      } else {
        showToast('error', 'Task Rejected', `"${task.title}" moved to Rejected.`)
      }
    }, 270)
  }

  return (
    <div
      className={`bg-white/10 backdrop-blur-xl border border-white/[0.12] rounded-xl p-4 flex flex-col gap-2.5 shadow-lg transition-all duration-300 ${
        exiting
          ? 'animate-fade-out-shrink'
          : 'animate-slide-down hover:bg-white/[0.15] hover:border-white/20 hover:shadow-xl hover:shadow-purple-500/10'
      }`}
    >
      {/* Status badge + date */}
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${STATUS_BADGE[task.status]}`}>
          {STATUS_ICON[task.status]} {STATUS_LABEL[task.status]}
        </span>
        {task.date && (
          <span className="text-[11px] text-white/35 font-medium">{task.date}</span>
        )}
      </div>

      {/* Title */}
      <h4 className="font-bold text-white text-sm leading-snug">{task.title}</h4>

      {/* Description */}
      <p className="text-xs text-white/55 leading-relaxed line-clamp-2">{task.description}</p>

      {/* Category pill */}
      {task.category && task.category !== 'General' && (
        <span className="self-start text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-violet-400/15 border border-violet-400/25 text-violet-300">
          {task.category}
        </span>
      )}

      {/* Accept / Reject — pending tasks only */}
      {showActions && (
        <div className="flex gap-2 pt-1">
          <button
            onClick={() => handleAction('active')}
            className="flex-1 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/40"
          >
            ✓ Accept
          </button>
          <button
            onClick={() => handleAction('rejected')}
            className="flex-1 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-500/25 hover:shadow-lg hover:shadow-rose-500/40"
          >
            ✕ Reject
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskCard
