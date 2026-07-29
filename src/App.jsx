import React, { useState } from 'react'
import { useApp } from './Context/AppContext'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'
import Sidebar from './Components/Common/Sidebar'
import Toast from './Components/Common/Toast'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'

const ADMIN_EMAIL = 'admin@example.com'
const ADMIN_PASS  = '123'

/* ── Fixed atmospheric gradient background with colored light blobs ── */
const GlassBg = () => (
  <div
    className="fixed inset-0 -z-10 overflow-hidden"
    style={{ background: 'linear-gradient(135deg, #0a0520 0%, #0d0a2e 45%, #050e1f 100%)' }}
  >
    {/* Purple glow — top-left */}
    <div className="absolute -top-48 -left-48 w-[800px] h-[800px] rounded-full bg-purple-600/30 blur-[160px]" />
    {/* Blue glow — top-right */}
    <div className="absolute -top-24 -right-48 w-[700px] h-[700px] rounded-full bg-blue-500/25 blur-[140px]" />
    {/* Teal glow — bottom-center */}
    <div className="absolute -bottom-48 left-1/3 w-[700px] h-[700px] rounded-full bg-teal-500/20 blur-[150px]" />
    {/* Violet glow — middle-right */}
    <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-500/15 blur-[120px]" />
  </div>
)

const App = () => {
  const { employees, registerEmployee } = useApp()

  const [session,       setSession]       = useState(null)
  const [authView,      setAuthView]      = useState('login')
  const [view,          setView]          = useState('admin')
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id ?? null)

  const handleLogin = (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setSession({ role: 'admin' })
      return true
    }
    const emp = employees.find(e => e.email === email && e.password === password)
    if (emp) {
      setSession({ role: 'employee', empId: emp.id })
      return true
    }
    return false
  }

  const handleRegister = (name, email, password) => {
    const newEmp = registerEmployee(name, email, password)
    if (!newEmp) return false
    setSession({ role: 'employee', empId: newEmp.id })
    return true
  }

  const handleLogout = () => {
    setSession(null)
    setAuthView('login')
    setView('admin')
  }

  const viewEmployee = (empId) => {
    setSelectedEmpId(empId)
    setView('employee')
  }

  /* ── Not logged in ── */
  if (!session) {
    if (authView === 'register') {
      return <Register onRegister={handleRegister} onBack={() => setAuthView('login')} />
    }
    return <Login onLogin={handleLogin} onRegister={() => setAuthView('register')} />
  }

  /* ── Employee session ── */
  if (session.role === 'employee') {
    const emp = employees.find(e => e.id === session.empId)
    return (
      <>
        <GlassBg />
        <div className="flex flex-col h-screen overflow-hidden">

          {/* Glass top bar */}
          <header className="flex-shrink-0 h-14 bg-white/5 backdrop-blur-2xl border-b border-white/10 shadow-lg flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-violet-500/40">
                W
              </div>
              <span className="font-bold text-white text-sm">
                WorkFlow <span className="text-white/40 font-normal">EMS</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white/20"
                style={{ background: emp?.color ?? '#4F46E5' }}
              >
                {emp ? emp.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : '?'}
              </div>
              <span className="text-sm font-medium text-white/80">{emp?.name}</span>
              <button
                onClick={handleLogout}
                className="ml-2 text-xs font-semibold text-white/40 hover:text-rose-300 transition-all px-3 py-1.5 rounded-lg hover:bg-rose-500/10 border border-transparent hover:border-rose-400/20"
              >
                Sign Out
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            {emp && <EmployeeDashboard employee={emp} />}
          </main>

          <Toast />
        </div>
      </>
    )
  }

  /* ── Admin session ── */
  const selectedEmployee = employees.find(e => e.id === selectedEmpId)

  return (
    <>
      <GlassBg />
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          view={view}
          setView={setView}
          employees={employees}
          selectedEmpId={selectedEmpId}
          setSelectedEmpId={setSelectedEmpId}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto">
          {view === 'admin' && (
            <AdminDashboard
              employees={employees}
              onViewEmployee={viewEmployee}
            />
          )}
          {view === 'employee' && selectedEmployee && (
            <EmployeeDashboard employee={selectedEmployee} />
          )}
        </main>
        <Toast />
      </div>
    </>
  )
}

export default App
