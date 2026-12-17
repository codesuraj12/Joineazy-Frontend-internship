import { users } from './data.js'

export default function Login({ onLogin }) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
                <h1 className="text-2xl font-bold">Assignment Dashboard</h1>
                <p className="mb-4 text-slate-500">Choose a user to continue</p>
                <ul className="space-y-2">
                    {users.map((user) => (
                        <li key={user.id}>
                            <button
                                onClick={() => onLogin(user)}
                                className="flex w-full justify-between rounded-lg border p-3 hover:border-blue-500 hover:bg-blue-50"
                            >
                                <span>{user.name}</span>
                                <span className="text-sm text-slate-500 capitalize">{user.role}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}