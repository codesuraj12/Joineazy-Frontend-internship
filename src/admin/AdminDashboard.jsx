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

    if (loading) return <p role="status">Loading assignments...</p>

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl font-bold">My created assignments</h1>
                <button onClick={() => setEditing({})} className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                    New assignment
                </button>
            </div>
            {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>}
            {assignments.length === 0 && !error && <p className="text-slate-500">You have not created any assignments.</p>}

            {assignments.map((a) => (
                <article key={a.id} className="space-y-3 rounded-xl bg-white p-4 shadow-sm">
                    <div>
                        <h2 className="font-semibold break-words">{a.title}</h2>
                        <p className="text-slate-600 break-words">{a.description}</p>
                        <p className="text-sm text-slate-500">Due: {a.dueDate}</p>
                        <a href={a.driveLink} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                            Open Drive link
                        </a>
                    </div>
                    <ProgressBar done={a.students.filter((s) => s.submitted).length} total={a.students.length} />
                    <ul className="divide-y text-sm">
                        {a.students.map((s) => (
                            <li key={s.id} className="flex justify-between py-2">
                                <span>{s.name}</span>
                                <span className={s.submitted ? 'text-green-700' : 'text-amber-700'}>
                                    {s.submitted ? 'Submitted' : 'Not submitted'}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex gap-2">
                        <button onClick={() => setEditing(a)} className="rounded-lg border px-4 py-2 text-sm">Edit</button>
                        <button onClick={() => setDeleting(a)} className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700">
                            Delete
                        </button>
                    </div>
                </article>
            ))}

            {editing && (
                <Modal title={editing.id ? 'Edit assignment' : 'New assignment'} onClose={() => setEditing(null)}>
                    <AssignmentForm assignment={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
                </Modal>
            )}
            {deleting && (
                <Modal title="Delete assignment" onClose={() => setDeleting(null)}>
                    <p className="mb-4">Delete “{deleting.title}” and its submissions?</p>
                    <div className="flex justify-end gap-2">
                        <button onClick={() => setDeleting(null)} className="rounded-lg border px-4 py-2">Cancel</button>
                        <button onClick={handleDelete} className="rounded-lg bg-red-600 px-4 py-2 text-white">Delete</button>
                    </div>
                </Modal>
            )}
        </div>
    )
}