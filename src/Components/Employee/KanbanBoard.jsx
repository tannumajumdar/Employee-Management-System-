import React from 'react'
import TaskCard from './TaskCard'

const COLUMNS = [
  {
    key:         'pending',
    label:       'New Requests',
    dot:         'bg-amber-400',
    divider:     'border-amber-400/30',
    badge:       'bg-amber-400/15 border border-amber-400/25 text-amber-300',
    emptyColor:  'text-white/25',
    showActions: true,
  },
  {
    key:         'active',
    label:       'In Progress',
    dot:         'bg-emerald-400',
    divider:     'border-emerald-400/30',
    badge:       'bg-emerald-400/15 border border-emerald-400/25 text-emerald-300',
    emptyColor:  'text-white/25',
    showActions: false,
  },
  {
    key:         'rejected',
    label:       'Rejected',
    dot:         'bg-rose-400',
    divider:     'border-rose-400/30',
    badge:       'bg-rose-400/15 border border-rose-400/25 text-rose-300',
    emptyColor:  'text-white/25',
    showActions: false,
  },
]

const KanbanBoard = ({ employee }) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
    {COLUMNS.map(col => {
      const tasks = employee.tasks.filter(t => t.status === col.key)
      return (
        <Column
          key={col.key}
          col={col}
          tasks={tasks}
          employeeId={employee.id}
        />
      )
    })}
  </div>
)

const Column = ({ col, tasks, employeeId }) => (
  <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-h-64 shadow-xl">

    {/* Column header */}
    <div className={`flex items-center justify-between pb-3 mb-4 border-b ${col.divider}`}>
      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${col.dot} shadow-sm`} />
        <h3 className="text-sm font-bold text-white/80">{col.label}</h3>
      </div>
      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${col.badge}`}>
        {tasks.length}
      </span>
    </div>

    {/* Task list */}
    <div className="flex flex-col gap-3">
      {tasks.length === 0 ? (
        <div className={`flex flex-col items-center justify-center py-12 select-none ${col.emptyColor}`}>
          <span className="text-3xl mb-2 opacity-50">📭</span>
          <p className="text-xs">No tasks here</p>
        </div>
      ) : (
        tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            employeeId={employeeId}
            showActions={col.showActions}
          />
        ))
      )}
    </div>
  </div>
)

export default KanbanBoard
