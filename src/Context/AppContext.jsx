import React, { createContext, useContext, useState, useCallback } from 'react'

export const AppContext = createContext()
export const useApp = () => useContext(AppContext)

/* ── normalise legacy boolean-flag tasks to a single `status` field ── */
const toStatus = (t) => {
  if (t.active)    return 'active'
  if (t.completed) return 'completed'
  if (t.failed)    return 'rejected'
  return 'pending'
}

const normaliseTask = (t, idx) => ({
  id:          t.id ?? Date.now() + idx,
  title:       t.title,
  description: t.description,
  category:    t.category || 'General',
  date:        t.date || '',
  status:      toStatus(t),
  assignedAt:  t.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
})

const ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'DevOps Engineer',
  'UI/UX Designer',
  'QA Engineer',
]

const COLORS = ['#4F46E5', '#7C3AED', '#0891B2', '#DB2777', '#D97706']

const normaliseEmployee = (emp, idx) => ({
  id:       emp.id,
  name:     emp.firstName,
  email:    emp.email,
  password: emp.password,
  role:     ROLES[idx % ROLES.length],
  color:    COLORS[idx % COLORS.length],
  tasks:    (emp.tasks || []).map(normaliseTask),
})

/* ── seed data (imported inline to avoid dependency on localStorage init) ── */
const RAW_EMPLOYEES = [
  {
    id: 1, firstName: 'Aarav', email: 'aarav1@example.com', password: '123',
    tasks: [
      { title: 'Prepare monthly report',  description: 'Compile and present monthly sales figures.',            date: '2026-05-28', category: 'Reporting',   active: true,  failed: false, new: false, completed: false },
      { title: 'Fix login bug #101',      description: 'Resolve intermittent login failure on mobile devices.', date: '2026-06-02', category: 'Development', active: false, failed: false, new: true,  completed: false },
      { title: 'Team standup notes',      description: 'Document action items from weekly standup.',            date: '2026-05-22', category: 'Meeting',     active: false, failed: false, new: false, completed: true  },
    ],
  },
  {
    id: 2, firstName: 'Vivaan', email: 'employee2@example.com', password: '123',
    tasks: [
      { title: 'Update landing page',     description: 'Add new hero section with updated copy and CTA.',       date: '2026-06-01', category: 'Development', active: true,  failed: false, new: false, completed: false },
      { title: 'Run QA regression tests', description: 'Execute full regression suite before release.',          date: '2026-05-30', category: 'Testing',     active: false, failed: true,  new: false, completed: false },
      { title: 'Client call prep',        description: 'Prepare agenda and slides for Thursday client call.',    date: '2026-05-20', category: 'Comms',       active: false, failed: false, new: false, completed: true  },
      { title: 'Fix UI alignment',        description: 'Button misalignment on checkout page (Safari only).',   date: '2026-06-04', category: 'UI/UX',       active: false, failed: false, new: true,  completed: false },
    ],
  },
  {
    id: 3, firstName: 'Aditya', email: 'employee3@example.com', password: '123',
    tasks: [
      { title: 'Production DB backup',    description: 'Run and verify full snapshot of the production DB.',    date: '2026-05-25', category: 'Database',    active: false, failed: false, new: false, completed: true  },
      { title: 'Optimise slow queries',   description: 'Profile analytics module and add missing indexes.',     date: '2026-06-03', category: 'Database',    active: true,  failed: false, new: false, completed: false },
      { title: 'Security audit',          description: 'Check open ports and dependency CVEs.',                 date: '2026-06-05', category: 'Security',    active: false, failed: false, new: true,  completed: false },
    ],
  },
  {
    id: 4, firstName: 'Ishaan', email: 'employee4@example.com', password: '123',
    tasks: [
      { title: 'Brand logo redesign',     description: 'Create three logo variants for stakeholder review.',    date: '2026-05-24', category: 'Design',      active: false, failed: false, new: false, completed: true  },
      { title: 'Marketing visuals',       description: 'Prepare social-media banners for June campaign.',       date: '2026-06-01', category: 'Design',      active: true,  failed: false, new: false, completed: false },
      { title: 'Incorporate feedback',    description: 'Apply client revision notes to prototype v3.',          date: '2026-06-06', category: 'Design',      active: false, failed: false, new: true,  completed: false },
    ],
  },
  {
    id: 5, firstName: 'Arjun', email: 'employee5@example.com', password: '123',
    tasks: [
      { title: 'Write API docs',          description: 'Document all public REST endpoints with examples.',     date: '2026-05-22', category: 'Docs',        active: false, failed: false, new: false, completed: true  },
      { title: 'Code review — PR #48',    description: 'Review auth-refactor PR; leave inline comments.',      date: '2026-06-02', category: 'Development', active: true,  failed: false, new: false, completed: false },
      { title: 'Production deploy',       description: 'Deploy v2.4 to prod after sign-off from QA.',          date: '2026-05-31', category: 'DevOps',      active: false, failed: true,  new: false, completed: false },
      { title: 'Monitor system logs',     description: 'Watch error rate after deploy; escalate if > 1%.',     date: '2026-06-03', category: 'Monitoring',  active: false, failed: false, new: true,  completed: false },
    ],
  },
]

const INITIAL_EMPLOYEES = RAW_EMPLOYEES.map(normaliseEmployee)

/* ── Provider ── */
export const AppProvider = ({ children }) => {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES)
  const [toasts,    setToasts]    = useState([])

  const addTask = useCallback((employeeId, { title, description, category, date }) => {
    setEmployees(prev => prev.map(emp =>
      emp.id !== employeeId ? emp : {
        ...emp,
        tasks: [
          ...emp.tasks,
          {
            id:          Date.now(),
            title,
            description,
            category:    category || 'General',
            date:        date || '',
            status:      'pending',
            assignedAt:  new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          },
        ],
      }
    ))
  }, [])

  const updateTaskStatus = useCallback((employeeId, taskId, newStatus) => {
    setEmployees(prev => prev.map(emp =>
      emp.id !== employeeId ? emp : {
        ...emp,
        tasks: emp.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t),
      }
    ))
  }, [])

  const registerEmployee = useCallback((name, email, password) => {
    if (employees.some(e => e.email === email)) return null
    const idx = employees.length
    const newEmployee = {
      id:       Date.now(),
      name,
      email,
      password,
      role:     ROLES[idx % ROLES.length],
      color:    COLORS[idx % COLORS.length],
      tasks:    [],
    }
    setEmployees(prev => [...prev, newEmployee])
    return newEmployee
  }, [employees])

  const showToast = useCallback((type, title, message) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3600)
  }, [])

  return (
    <AppContext.Provider value={{ employees, addTask, updateTaskStatus, registerEmployee, showToast, toasts }}>
      {children}
    </AppContext.Provider>
  )
}
