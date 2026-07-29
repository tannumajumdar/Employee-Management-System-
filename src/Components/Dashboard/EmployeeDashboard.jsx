import React from 'react'
import KanbanBoard from '../Employee/KanbanBoard'

const getInitials = (name) =>
  name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const StatRow = ({ label, value, valueClass }) => (
  <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.07] border border-white/10 hover:bg-white/10 transition-colors">
    <span className="text-sm text-white/60">{label}</span>
    <span className={`text-sm font-bold ${valueClass}`}>{value}</span>
  </div>
)

const LIGHTEN = { '#4F46E5':'#818CF8', '#7C3AED':'#A78BFA', '#0891B2':'#22D3EE', '#DB2777':'#F472B6', '#D97706':'#FCD34D' }
const lighten = (hex) => LIGHTEN[hex] ?? '#94A3B8'

const EmployeeDashboard = ({ employee }) => {
  const pending  = employee.tasks.filter(t => t.status === 'pending').length
  const active   = employee.tasks.filter(t => t.status === 'active').length
  const rejected = employee.tasks.filter(t => t.status === 'rejected').length
  const total    = employee.tasks.length

  return (
    <div className="flex min-h-screen">

      {/* ── Glass profile sidebar ── */}
      <aside className="w-60 flex-shrink-0 border-r border-white/10 bg-white/5 backdrop-blur-2xl flex flex-col gap-6 px-5 py-8">

        {/* Avatar + info */}
        <div className="flex flex-col items-center text-center gap-3">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-xl ring-2 ring-white/20"
            style={{ background: `linear-gradient(135deg, ${employee.color} 0%, ${lighten(employee.color)} 100%)` }}
          >
            {getInitials(employee.name)}
          </div>
          <div>
            <h2 className="font-bold text-white text-base leading-snug mt-1">{employee.name}</h2>
            <p className="text-xs font-semibold text-violet-300 mt-0.5">{employee.role}</p>
            <p className="text-[11px] text-white/40 mt-1 break-all">{employee.email}</p>
          </div>
        </div>

        <div className="border-t border-white/10" />

        {/* Task summary */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1 px-1">
            Task Summary
          </p>
          <StatRow label="Total"       value={total}    valueClass="text-white/80"    />
          <StatRow label="Pending"     value={pending}  valueClass="text-amber-300"   />
          <StatRow label="In Progress" value={active}   valueClass="text-emerald-300" />
          <StatRow label="Rejected"    value={rejected} valueClass="text-rose-300"    />
        </div>
      </aside>

      {/* ── Kanban board area ── */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {employee.name.split(' ')[0]}&apos;s Dashboard
          </h1>
          <p className="text-white/50 text-sm mt-1.5">
            Accept or reject your assigned tasks below.
          </p>
        </div>
        <KanbanBoard employee={employee} />
      </div>
    </div>
  )
}

export default EmployeeDashboard
