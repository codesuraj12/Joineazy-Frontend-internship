import { useState } from 'react'
import { students } from '../shared/storage.js'

const inputClass =
    'mt-1 w-full rounded-xl border border-slate-300 bg-white p-2.5 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100'
const labelClass = 'block text-sm font-medium text-slate-700'

export default function AssignmentForm({ assignment, onSave, onCancel }) {
    const [form, setForm] = useState({
        title: assignment.title ?? '',
        description: assignment.description ?? '',
        dueDate: assignment.dueDate ?? '',
        driveLink: assignment.driveLink ?? '',
    })
    const [forAll, setForAll] = useState(!Array.isArray(assignment.assignedTo))
    const [selected, setSelected] = useState(Array.isArray(assignment.assignedTo) ? assignment.assignedTo : [])
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    function toggle(id) {
        setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!form.title.trim() || !form.description.trim()) return setError('Title and description cannot be blank.')
        if (!/^https?:\/\//i.test(form.driveLink)) return setError('The link must start with http:// or https://')
        if (!forAll && selected.length === 0) return setError('Select at least one student.')

        setSaving(true)
        await onSave({ ...form, id: assignment.id, assignedTo: forAll ? 'all' : selected })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <label className={labelClass}>
                Title
                <input name="title" value={form.title} onChange={update} required className={inputClass} />
            </label>
            <label className={labelClass}>
                Description
                <textarea name="description" value={form.description} onChange={update} required rows={3} className={inputClass} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelClass}>
                    Due date
                    <input type="date" name="dueDate" value={form.dueDate} onChange={update} required className={inputClass} />
                </label>
                <label className={labelClass}>
                    Drive link
                    <input type="url" name="driveLink" value={form.driveLink} onChange={update} required className={inputClass} />
                </label>
            </div>

            <fieldset className="rounded-xl bg-slate-50 p-3">
                <legend className="px-1 text-sm font-medium text-slate-700">Assign to</legend>
                <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2">
                        <input type="radio" name="assign" checked={forAll} onChange={() => setForAll(true)} className="accent-indigo-600" />
                        All students
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="assign" checked={!forAll} onChange={() => setForAll(false)} className="accent-indigo-600" />
                        Selected students
                    </label>
                </div>
                {!forAll && (
                    <div className="mt-3 grid gap-1 sm:grid-cols-2">
                        {students.map((s) => (
                            <label key={s.id} className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-white">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(s.id)}
                                    onChange={() => toggle(s.id)}
                                    className="accent-indigo-600"
                                />
                                {s.name}
                            </label>
                        ))}
                    </div>
                )}
            </fieldset>

            {error && (
                <p role="alert" className="rounded-lg bg-red-50 p-2.5 text-sm text-red-700">
                    {error}
                </p>
            )}
            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 hover:bg-slate-50"
                >
                    Cancel
                </button>
                <button
                    disabled={saving}
                    className="cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 font-medium text-white shadow-sm disabled:opacity-50"
                >
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    )
}