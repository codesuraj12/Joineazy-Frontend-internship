import { useState } from 'react'
import Modal from '../shared/Modal.jsx'

// 'en-CA' formats the local date as YYYY-MM-DD
const isPastDue = (date) => date < new Date().toLocaleDateString('en-CA')

export default function AssignmentCard({ assignment, onSubmit }) {
    const [confirming, setConfirming] = useState(false)
    const [saving, setSaving] = useState(false)
    const { id, title, description, dueDate, driveLink, submitted } = assignment

    const overdue = !submitted && isPastDue(dueDate)

    async function confirm() {
        setSaving(true)
        await onSubmit(id)
        setSaving(false)
        setConfirming(false)
    }

    const badge = submitted
        ? ['Submitted', 'bg-green-100 text-green-700']
        : overdue
            ? ['Overdue', 'bg-red-100 text-red-700']
            : ['Not submitted', 'bg-amber-100 text-amber-800']

    return (
        <article className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold break-words">{title}</h2>
                <span className={`shrink-0 rounded-full px-2 py-1 text-xs ${badge[1]}`}>{badge[0]}</span>
            </div>
            <p className="text-slate-600 break-words">{description}</p>
            <p className="text-sm text-slate-500">Due: {dueDate}</p>
            <a href={driveLink} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                Open Drive link
            </a>
            {!submitted && (
                <button onClick={() => setConfirming(true)} className="mt-auto rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                    Yes, I have submitted
                </button>
            )}
            {confirming && (
                <Modal title="Confirm submission" onClose={() => setConfirming(false)}>
                    <p className="mb-4">Mark “{title}” as submitted? You cannot undo this.</p>
                    <div className="flex justify-end gap-2">
                        <button onClick={() => setConfirming(false)} className="rounded-lg border px-4 py-2">
                            Cancel
                        </button>
                        <button onClick={confirm} disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
                            {saving ? 'Saving...' : 'Confirm'}
                        </button>
                    </div>
                </Modal>
            )}
        </article>
    )
}