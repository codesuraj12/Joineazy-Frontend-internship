import { useState } from 'react'
import Login from './shared/Login.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'
import StudentDashboard from './student/StudentDashboard.jsx'
import { getSessionUser, setSessionUser } from './shared/storage.js'

export default function App() {
  const [user, setUser] = useState(getSessionUser)

  function changeUser(nextUser) {
    setSessionUser(nextUser)
    setUser(nextUser)
  }

  if (!user) return <Login onLogin={changeUser} />

  const Dashboard = user.role === 'admin' ? AdminDashboard : StudentDashboard

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 p-4">
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-slate-500 capitalize">{user.role}</p>
          </div>
          <button onClick={() => changeUser(null)} className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-50">
            Switch user
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl p-4">
        <Dashboard key={user.id} user={user} />
      </main>
    </div>
  )
}