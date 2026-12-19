import { useCallback, useEffect, useState } from 'react'
import AssignmentForm from './AssignmentForm.jsx'
import Modal from '../shared/Modal.jsx'
import ProgressBar from '../shared/ProgressBar.jsx'
import { deleteAssignment, getAdminAssignments, saveAssignment } from '../shared/storage.js'

export default function AdminDashboard({ user }) {
    const [assignments, setAssignments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editing, setEditing] = useState(null) // null = closed, {} = new
    const [deleting, setDeleting] = useState(null)

    const load = useCallback(
        () =>
            getAdminAssignments(user.id)
                .then(setAssignments)
                .catch(() => setError('Could not load assignments. Please refresh.'))
                .finally(() => setLoading(false)),
        [user.id],
    )

    useEffect(() => {
        load()
    }, [load])

    // Runs a save or delete, then reloads the list
    async function run(action) {
        try {
            setError('')
            await action()
            await load()
        } catch {
            setError('Something went wrong. Please try again.')
        }
    }

    async function handleSave(values) {
        await run(() => saveAssignment(values, user.id))
        setEditing(null)
    }

    async function handleDelete() {
        const { id } = deleting
        setDeleting(null)
        await run(() => deleteAssignment(id, user.id))
    }

    if (loading)
        return (
            <div role="status" className="flex items-center justify-center gap-3 py-20 text-slate-500">
                <span className="size-6 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
                Loading assignments...
            </div>
        )

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My assignments</h1>
                    <p className="text-slate-500">Create work and track who has submitted</p>
                </div>
                <button
                    onClick={() => setEditing({})}
                    className="cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 font-medium text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    + New assignment
                </button>
            </div>

            {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">
                    {error}
                </p>
            )}

            {assignments.length === 0 && !error && (
                <div className="rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center text-slate-500">
                    <p className="text-4xl" aria-hidden="true">📝</p>
                    <p className="mt-2">You have not created any assignments.</p>
                </div>
            )}

            {assignments.map((a) => (
                <article key={a.id} className="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                            <h2 className="text-lg font-semibold break-words">{a.title}</h2>
                            <p className="text-slate-600 break-words">{a.description}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm">
                                <span className="text-slate-500">📅 Due: {a.dueDate}</span>
                                <a
                                    href={a.driveLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-indigo-600 hover:underline"
                                >
                                    🔗 Open Drive link
                                </a>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setEditing(a)}
                                className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
                            >
                                ✏️ Edit
                            </button>
                            <button
                                onClick={() => setDeleting(a)}
                                className="cursor-pointer rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
                            >
                                🗑️ Delete
                            </button>
                        </div>
                    </div>

                    <ProgressBar done={a.students.filter((s) => s.submitted).length} total={a.students.length} />

                    <ul className="grid gap-2 sm:grid-cols-2">
                        {a.students.map((s) => (
                            <li key={s.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 text-sm">
                                <span
                                    aria-hidden="true"
                                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700"
                                >
                                    {s.name[0]}
                                </span>
                                <span className="flex-1 truncate">{s.name}</span>
                                <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${s.submitted ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                                        }`}
                                >
                                    {s.submitted ? 'Submitted' : 'Not submitted'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </article>
            ))}

            {editing && (
                <Modal title={editing.id ? 'Edit assignment' : 'New assignment'} onClose={() => setEditing(null)}>
                    <AssignmentForm assignment={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
                </Modal>
            )}
            {deleting && (
                <Modal title="Delete assignment" onClose={() => setDeleting(null)}>
                    <p className="mb-5 text-slate-600">Delete “{deleting.title}” and its submissions?</p>
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={() => setDeleting(null)}
                            className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDelete}
                            className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
                        >
                            Delete
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    )
}