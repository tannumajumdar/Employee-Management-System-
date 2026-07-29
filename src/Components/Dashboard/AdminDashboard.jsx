import React, { useState } from 'react'
import AssignTaskModal from '../Admin/AssignTaskModal'

const getInitials = (name) =>
  name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

/* ── Stat Card ── */
const StatCard = ({ label, value, accent }) => {
  const styles = {
    indigo:  { border: 'border-indigo-400/25',  dot: 'bg-indigo-400',  val: 'text-indigo-200',  sub: 'text-indigo-300/70', glow: 'hover:shadow-indigo-500/20'  },
    amber:   { border: 'border-amber-400/25',   dot: 'bg-amber-400',   val: 'text-amber-200',   sub: 'text-amber-300/70',  glow: 'hover:shadow-amber-500/20'   },
    emerald: { border: 'border-emerald-400/25', dot: 'bg-emerald-400', val: 'text-emerald-200', sub: 'text-emerald-300/70',glow: 'hover:shadow-emerald-500/20' },
  }
  const s = styles[accent]
  return (
    <div className={`relative overflow-hidden bg-white/10 backdrop-blur-xl border ${s.border} rounded-2xl p-6 flex flex-col gap-2 shadow-xl transition-all duration-300 hover:bg-white/15 hover:shadow-2xl ${s.glow}`}>
      {/* Decorative dot */}
      <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${s.dot} opacity-60`} />
      <span className={`text-4xl font-extrabold ${s.val}`}>{value}</span>
      <span className={`text-sm font-medium ${s.sub}`}>{label}</span>
    </div>
  )
}

/* ── Small stat pill inside employee card ── */
const StatPill = ({ label, value, color }) => {
  const map = {
    amber:   { bg: 'bg-amber-400/15   border-amber-400/25',   val: 'text-amber-300',   lbl: 'text-amber-400/60'   },
    emerald: { bg: 'bg-emerald-400/15 border-emerald-400/25', val: 'text-emerald-300', lbl: 'text-emerald-400/60' },
    rose:    { bg: 'bg-rose-400/15    border-rose-400/25',    val: 'text-rose-300',    lbl: 'text-rose-400/60'    },
  }
  const s = map[color]
  return (
    <div className={`${s.bg} border rounded-xl p-2 text-center`}>
      <div className={`text-xl font-extrabold ${s.val}`}>{value}</div>
      <div className={`text-[10px] font-semibold ${s.lbl} mt-0.5`}>{label}</div>
    </div>
  )
}

const LIGHTEN = { '#4F46E5':'#818CF8', '#7C3AED':'#A78BFA', '#0891B2':'#22D3EE', '#DB2777':'#F472B6', '#D97706':'#FCD34D' }
const lighten = (hex) => LIGHTEN[hex] ?? '#94A3B8'

/* ── Employee Card ── */
const EmployeeCard = ({ emp, onAssign, onView }) => {
  const pending  = emp.tasks.filter(t => t.status === 'pending').length
  const active   = emp.tasks.filter(t => t.status === 'active').length
  const rejected = emp.tasks.filter(t => t.status === 'rejected').length

  return (
    <div className="group bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl shadow-xl hover:bg-white/[0.14] hover:border-white/25 hover:shadow-2xl hover:shadow-purple-500/15 transition-all duration-300 p-5 flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0 ring-1 ring-white/20"
          style={{ background: `linear-gradient(135deg, ${emp.color} 0%, ${lighten(emp.color)} 100%)` }}
        >
          {getInitials(emp.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-white truncate">{emp.name}</h3>
          <p className="text-xs text-violet-300 font-semibold mt-0.5">{emp.role}</p>
          <p className="text-xs text-white/40 truncate mt-0.5">{emp.email}</p>
        </div>
      </div>

      {/* Task stats */}
      <div className="grid grid-cols-3 gap-2">
        <StatPill label="Pending"     value={pending}  color="amber"   />
        <StatPill label="In Progress" value={active}   color="emerald" />
        <StatPill label="Rejected"    value={rejected} color="rose"    />
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={onAssign}
          className="flex-1 py-2 px-3 bg-gradient-to-r from-blue-500 to-violet-600 hover:from-blue-400 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/50"
        >
          + Assign Task
        </button>
        <button
          onClick={onView}
          title="View employee dashboard"
          className="px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/25 text-white/70 hover:text-white text-sm font-bold rounded-xl transition-all"
        >
          →
        </button>
      </div>
    </div>
  )
}

/* ── Admin Dashboard ── */
const AdminDashboard = ({ employees, onViewEmployee }) => {
  const [modalEmpId, setModalEmpId] = useState(null)

  const totalPending = employees.reduce((s, e) => s + e.tasks.filter(t => t.status === 'pending').length, 0)
  const totalActive  = employees.reduce((s, e) => s + e.tasks.filter(t => t.status === 'active').length, 0)

  const modalEmployee = employees.find(e => e.id === modalEmpId)

  return (
    <div className="p-8 min-h-full">

      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Admin Panel</h1>
        <p className="text-white/50 text-sm mt-1.5">Manage your team and assign tasks.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Employees"   value={employees.length} accent="indigo"  />
        <StatCard label="Pending Tasks"     value={totalPending}     accent="amber"   />
        <StatCard label="Tasks In Progress" value={totalActive}      accent="emerald" />
      </div>

      {/* Employee grid */}
      <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">Team Members</p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            emp={emp}
            onAssign={() => setModalEmpId(emp.id)}
            onView={()  => onViewEmployee(emp.id)}
          />
        ))}
      </div>

      {/* Assign task modal */}
      {modalEmployee && (
        <AssignTaskModal
          employee={modalEmployee}
          onClose={() => setModalEmpId(null)}
        />
      )}
    </div>
  )
}

export default AdminDashboard
