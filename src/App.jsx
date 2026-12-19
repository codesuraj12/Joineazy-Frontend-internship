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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-900/90 text-white shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-lg font-bold shadow-md"
            >
              {user.name.replace('Prof. ', '')[0]}
            </span>
            <div className="leading-tight">
              <p className="font-semibold">{user.name}</p>
              <span className="mt-0.5 inline-block rounded-full bg-white/10 px-2 py-0.5 text-xs text-cyan-300 capitalize">
                {user.role}
              </span>
            </div>
          </div>
          <button
            onClick={() => changeUser(null)}
            className="cursor-pointer rounded-lg border border-white/20 px-3 py-2 text-sm transition hover:bg-white/10"
          >
            Switch user
          </button>
        </div>
        <div aria-hidden="true" className="h-0.5 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500" />
      </header>
      <main className="mx-auto max-w-4xl p-4 pb-12">
        <Dashboard key={user.id} user={user} />
      </main>
    </div>
  )
}