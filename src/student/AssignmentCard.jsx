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

    const status = submitted
        ? { label: 'Submitted', badge: 'bg-emerald-100 text-emerald-700', edge: 'border-l-emerald-500' }
        : overdue
            ? { label: 'Overdue', badge: 'bg-red-100 text-red-700', edge: 'border-l-red-500' }
            : { label: 'Not submitted', badge: 'bg-amber-100 text-amber-800', edge: 'border-l-amber-400' }

    return (
        <article
            className={`flex flex-col gap-3 rounded-2xl border-l-4 bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg ${status.edge}`}
        >
            <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold break-words">{title}</h2>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${status.badge}`}>
                    {status.label}
                </span>
            </div>

            <p className="text-slate-600 break-words">{description}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className={overdue ? 'font-medium text-red-600' : 'text-slate-500'}>📅 Due: {dueDate}</span>
                <a
                    href={driveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-indigo-600 hover:underline"
                >
                    🔗 Open Drive link
                </a>
            </div>

            {!submitted && (
                <button
                    onClick={() => setConfirming(true)}
                    className="mt-auto cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 font-medium text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    Yes, I have submitted
                </button>
            )}

            {confirming && (
                <Modal title="Confirm submission" onClose={() => setConfirming(false)}>
                    <p className="mb-5 text-slate-600">
                        Mark “{title}” as submitted? You cannot undo this.
                    </p>
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={() => setConfirming(false)}
                            className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={confirm}
                            disabled={saving}
                            className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {saving ? 'Saving...' : 'Confirm'}
                        </button>
                    </div>
                </Modal>
            )}
        </article>
    )
}