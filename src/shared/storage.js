// Mock API: the only file that reads or writes localStorage.
import { users, seedData } from './data.js'

const DATA_KEY = 'dashboard-data'
const USER_KEY = 'dashboard-user'

const wait = () => new Promise((resolve) => setTimeout(resolve, 300))

function read() {
    const saved = localStorage.getItem(DATA_KEY)
    return saved ? JSON.parse(saved) : structuredClone(seedData)
}

function write(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data))
}

const isAssigned = (assignment, studentId) =>
    assignment.assignedTo === 'all' || assignment.assignedTo.includes(studentId)

const hasSubmitted = (data, assignmentId, studentId) =>
    data.submissions.some((s) => s.assignmentId === assignmentId && s.studentId === studentId)

export const students = users.filter((u) => u.role === 'student')

export function getSessionUser() {
    return users.find((u) => u.id === localStorage.getItem(USER_KEY)) ?? null
}

export function setSessionUser(user) {
    if (user) localStorage.setItem(USER_KEY, user.id)
    else localStorage.removeItem(USER_KEY)
}

export async function getStudentAssignments(studentId) {
    await wait()
    const data = read()
    return data.assignments
        .filter((a) => isAssigned(a, studentId))
        .map((a) => ({ ...a, submitted: hasSubmitted(data, a.id, studentId) }))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}

export async function getAdminAssignments(adminId) {
    await wait()
    const data = read()
    return data.assignments
        .filter((a) => a.createdBy === adminId)
        .map((a) => ({
            ...a,
            students: students
                .filter((s) => isAssigned(a, s.id))
                .map((s) => ({ ...s, submitted: hasSubmitted(data, a.id, s.id) })),
        }))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}

export async function saveAssignment(values, adminId) {
    await wait()
    const data = read()
    if (values.id) {
        data.assignments = data.assignments.map((a) =>
            a.id === values.id && a.createdBy === adminId ? { ...a, ...values } : a,
        )
    } else {
        data.assignments.push({ ...values, id: crypto.randomUUID(), createdBy: adminId })
    }
    write(data)
}

export async function deleteAssignment(id, adminId) {
    await wait()
    const data = read()
    if (!data.assignments.some((a) => a.id === id && a.createdBy === adminId)) return
    data.assignments = data.assignments.filter((a) => a.id !== id)
    data.submissions = data.submissions.filter((s) => s.assignmentId !== id)
    write(data)
}

export async function submitAssignment(assignmentId, studentId) {
    await wait()
    const data = read()
    if (!hasSubmitted(data, assignmentId, studentId)) {
        data.submissions.push({ assignmentId, studentId })
        write(data)
    }
}