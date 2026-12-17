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

    if (loading) return <p role="status">Loading assignments...</p>

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">My assignments</h1>
            {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>}
            <ProgressBar done={assignments.filter((a) => a.submitted).length} total={assignments.length} />
            {assignments.length === 0 && !error && <p className="text-slate-500">No assignments yet.</p>}
            <div className="grid gap-4 md:grid-cols-2">
                {assignments.map((a) => (
                    <AssignmentCard key={a.id} assignment={a} onSubmit={handleSubmit} />
                ))}
            </div>
        </div>
    )
}