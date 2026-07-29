import React from 'react'

const getInitials = (name) =>
  name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const IconGrid = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

const IconLogout = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
)

const Sidebar = ({ view, setView, employees, selectedEmpId, setSelectedEmpId, onLogout }) => {

  const handleSelectEmployee = (empId) => {
    setSelectedEmpId(empId)
    setView('employee')
  }

  return (
    <aside className="w-60 flex-shrink-0 bg-white/5 backdrop-blur-2xl border-r border-white/10 flex flex-col h-screen overflow-y-auto">

      {/* ── Logo ── */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-black text-base shadow-lg shadow-violet-500/40 flex-shrink-0">
            W
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">WorkFlow</p>
            <p className="text-white/40 text-xs mt-0.5">EMS Platform</p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">

        {/* Admin Panel */}
        <button
          onClick={() => setView('admin')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            view === 'admin'
              ? 'bg-gradient-to-r from-blue-500/60 to-violet-600/60 text-white shadow-lg shadow-violet-500/20 border border-white/20 backdrop-blur-sm'
              : 'text-white/60 hover:bg-white/10 hover:text-white'
          }`}
        >
          <IconGrid />
          Admin Panel
        </button>

        {/* Section label */}
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-3 pt-5 pb-2">
          Employee Views
        </p>

        {/* Employee list */}
        {employees.map((emp) => {
          const pending  = emp.tasks.filter(t => t.status === 'pending').length
          const isActive = view === 'employee' && selectedEmpId === emp.id

          return (
            <button
              key={emp.id}
              onClick={() => handleSelectEmployee(emp.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white border border-white/20 shadow-md shadow-black/20'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {/* Mini avatar */}
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 shadow-sm"
                style={{ background: emp.color }}
              >
                {getInitials(emp.name)}
              </div>

              <span className="flex-1 text-left truncate text-xs font-medium">{emp.name}</span>

              {/* Pending badge */}
              {pending > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/50'
                }`}>
                  {pending}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* ── Logout ── */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:bg-rose-500/10 hover:text-rose-300 border border-transparent hover:border-rose-400/20 transition-all duration-200"
        >
          <IconLogout />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
