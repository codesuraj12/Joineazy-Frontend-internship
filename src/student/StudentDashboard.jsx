import { useCallback, useEffect, useState } from 'react'
import AssignmentCard from './AssignmentCard.jsx'
import ProgressBar from '../shared/ProgressBar.jsx'
import { getStudentAssignments, submitAssignment } from '../shared/storage.js'

export default function StudentDashboard({ user }) {
    const [assignments, setAssignments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const load = useCallback(
        () =>
            getStudentAssignments(user.id)
                .then(setAssignments)
                .catch(() => setError('Could not load assignments. Please refresh.'))
                .finally(() => setLoading(false)),
        [user.id],
    )

    useEffect(() => {
        load()
    }, [load])

    async function handleSubmit(assignmentId) {
        try {
            setError('')
            await submitAssignment(assignmentId, user.id)
            await load()
        } catch {
            setError('Could not save your submission. Please try again.')
        }
    }

    if (loading)
        return (
            <div role="status" className="flex items-center justify-center gap-3 py-20 text-slate-500">
                <span className="size-6 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
                Loading assignments...
            </div>
        )

    const done = assignments.filter((a) => a.submitted).length

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Hi, {user.name.split(' ')[0]} 👋</h1>
                <p className="text-slate-500">Here are your assignments</p>
            </div>

            {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">
                    {error}
                </p>
            )}

            <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <h2 className="mb-3 font-semibold">Your progress</h2>
                <ProgressBar done={done} total={assignments.length} />
            </section>

            {assignments.length === 0 && !error && (
                <div className="rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center text-slate-500">
                    <p className="text-4xl" aria-hidden="true">📭</p>
                    <p className="mt-2">No assignments yet.</p>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {assignments.map((a) => (
                    <AssignmentCard key={a.id} assignment={a} onSubmit={handleSubmit} />
                ))}
            </div>
        </div>
    )
}