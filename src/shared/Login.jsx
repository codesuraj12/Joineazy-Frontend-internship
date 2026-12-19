import { useState } from 'react'
import { users } from './data.js'

const roles = [
    { id: 'student', label: '🎓 Student' },
    { id: 'admin', label: '🧑‍🏫 Admin' },
]

export default function Login({ onLogin }) {
    const [role, setRole] = useState('student')

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
            {/* Decorative blurred circles */}
            <div aria-hidden="true" className="absolute -top-24 -left-24 size-96 rounded-full bg-cyan-400/40 blur-3xl" />
            <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-96 rounded-full bg-pink-300/40 blur-3xl" />
            <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300/30 blur-3xl" />

            <div className="relative w-full max-w-sm rounded-3xl border border-white/40 bg-white/90 p-6 text-slate-900 shadow-2xl backdrop-blur-xl">
                <div className="mb-6 text-center">
                    <div
                        aria-hidden="true"
                        className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl shadow-lg"
                    >
                        📚
                    </div>
                    <h1 className="mt-3 text-2xl font-bold">Assignment Dashboard</h1>
                    <p className="text-slate-500">Choose your role to log in</p>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                    {roles.map((r) => (
                        <button
                            key={r.id}
                            onClick={() => setRole(r.id)}
                            aria-pressed={role === r.id}
                            className={`cursor-pointer rounded-lg p-2 font-medium transition ${role === r.id ? 'bg-white text-indigo-700 shadow' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>

                <ul className="space-y-2">
                    {users
                        .filter((user) => user.role === role)
                        .map((user) => (
                            <li key={user.id}>
                                <button
                                    onClick={() => onLogin(user)}
                                    className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 font-semibold text-white"
                                    >
                                        {user.name.replace('Prof. ', '')[0]}
                                    </span>
                                    <span className="flex-1">{user.name}</span>
                                    <span aria-hidden="true" className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500">
                                        →
                                    </span>
                                </button>
                            </li>
                        ))}
                </ul>
            </div>
        </main>
    )
}