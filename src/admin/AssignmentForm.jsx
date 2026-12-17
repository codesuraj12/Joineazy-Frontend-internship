import { useState } from 'react'
import { students } from '../shared/storage.js'

const inputClass = 'mt-1 w-full rounded-lg border p-2'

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
        <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block">
                Title
                <input name="title" value={form.title} onChange={update} required className={inputClass} />
            </label>
            <label className="block">
                Description
                <textarea name="description" value={form.description} onChange={update} required className={inputClass} />
            </label>
            <label className="block">
                Due date
                <input type="date" name="dueDate" value={form.dueDate} onChange={update} required className={inputClass} />
            </label>
            <label className="block">
                Drive link
                <input type="url" name="driveLink" value={form.driveLink} onChange={update} required className={inputClass} />
            </label>

            <fieldset>
                <legend>Assign to</legend>
                <label className="mr-4">
                    <input type="radio" name="assign" checked={forAll} onChange={() => setForAll(true)} /> All students
                </label>
                <label>
                    <input type="radio" name="assign" checked={!forAll} onChange={() => setForAll(false)} /> Selected students
                </label>
                {!forAll &&
                    students.map((s) => (
                        <label key={s.id} className="mt-1 block">
                            <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggle(s.id)} /> {s.name}
                        </label>
                    ))}
            </fieldset>

            {error && <p role="alert" className="text-red-700">{error}</p>}
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onCancel} className="rounded-lg border px-4 py-2">Cancel</button>
                <button disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    )
}