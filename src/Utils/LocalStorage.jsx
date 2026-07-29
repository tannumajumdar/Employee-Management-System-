const Employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "aarav1@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      new: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Prepare report",
        description: "Monthly sales report",
        date: "2026-05-14",
        category: "Reporting",
        active: true,
        failed: false,
        new: true,
        completed: false
      },
      {
        title: "Team meeting",
        description: "Discuss project progress",
        date: "2026-05-15",
        category: "Meeting",
        active: false,
        failed: false,
        new: false,
        completed: true
      },
      {
        title: "Fix bug #101",
        description: "Resolve login issue",
        date: "2026-04-12",
        category: "Development",
        active: true,
        failed: false,
        new: false,
        completed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Vivaan",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Client call",
        description: "Project discussion with client",
        date: "2026-04-09",
        category: "Communication",
        active: false,
        failed: false,
        new: false,
        completed: true
      },
      {
        title: "Update website",
        description: "Add new landing page",
        date: "2026-04-10",
        category: "Development",
        active: true,
        failed: false,
        new: true,
        completed: false
      },
      {
        title: "Test features",
        description: "Run QA tests",
        date: "2026-04-11",
        category: "Testing",
        active: false,
        failed: true,
        new: false,
        completed: false
      },
      {
        title: "Fix UI issue",
        description: "Resolve button alignment",
        date: "2026-04-12",
        category: "UI/UX",
        active: true,
        failed: false,
        new: false,
        completed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Aditya",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      new: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Database backup",
        description: "Backup production DB",
        date: "2026-04-08",
        category: "Database",
        active: false,
        failed: false,
        new: false,
        completed: true
      },
      {
        title: "Optimize query",
        description: "Improve performance",
        date: "2026-04-09",
        category: "Database",
        active: true,
        failed: false,
        new: true,
        completed: false
      },
      {
        title: "Security audit",
        description: "Check vulnerabilities",
        date: "2026-04-10",
        category: "Security",
        active: true,
        failed: false,
        new: false,
        completed: false
      }
    ]
  },
  {
    id: 4,
    firstName: "Ishaan",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      new: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Design logo",
        description: "Create new brand logo",
        date: "2026-04-07",
        category: "Design",
        active: false,
        failed: false,
        new: false,
        completed: true
      },
      {
        title: "Edit images",
        description: "Prepare marketing visuals",
        date: "2026-04-08",
        category: "Design",
        active: true,
        failed: false,
        new: true,
        completed: false
      },
      {
        title: "Review feedback",
        description: "Incorporate client feedback",
        date: "2026-04-09",
        category: "Design",
        active: true,
        failed: false,
        new: false,
        completed: false
      }
    ]
  },
  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Write documentation",
        description: "API documentation",
        date: "2026-04-06",
        category: "Documentation",
        active: false,
        failed: false,
        new: false,
        completed: true
      },
      {
        title: "Code review",
        description: "Review team PRs",
        date: "2026-04-07",
        category: "Development",
        active: true,
        failed: false,
        new: true,
        completed: false
      },
      {
        title: "Deploy app",
        description: "Production deployment",
        date: "2026-04-08",
        category: "DevOps",
        active: false,
        failed: true,
        new: false,
        completed: false
      },
      {
        title: "Monitor logs",
        description: "Check system logs",
        date: "2026-04-09",
        category: "Monitoring",
        active: true,
        failed: false,
        new: false,
        completed: false
      }
    ]
  }
];

  const Admin = {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
  export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(Employees))
    localStorage.setItem('admin', JSON.stringify(Admin))
  }
  export const getLocalStorage = () => {
    const employees = localStorage.getItem('employees')
    const admin = localStorage.getItem('admin')
  
    return {
      employees: employees ? JSON.parse(employees) : Employees,
      admin: admin ? JSON.parse(admin) : Admin
    }
  }