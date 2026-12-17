export const users = [
    { id: 'a1', name: 'Prof. Sharma', role: 'admin' },
    { id: 'a2', name: 'Prof. Iyer', role: 'admin' },
    { id: 's1', name: 'Aarav Patil', role: 'student' },
    { id: 's2', name: 'Diya Mehta', role: 'student' },
    { id: 's3', name: 'Kabir Khan', role: 'student' },
    { id: 's4', name: 'Neha Joshi', role: 'student' },
    { id: 's5', name: 'Rohan Das', role: 'student' },
]

export const seedData = {
    assignments: [
        {
            id: '1',
            title: 'React Basics',
            description: 'Build a todo app using components and hooks.',
            dueDate: '2026-12-24',
            driveLink: 'https://drive.google.com/',
            createdBy: 'a1',
            assignedTo: 'all',
        },
        {
            id: '2',
            title: 'Database Design',
            description: 'Draw an ER diagram for a library system.',
            dueDate: '2026-12-10',
            driveLink: 'https://drive.google.com/',
            createdBy: 'a2',
            assignedTo: ['s1', 's2', 's3'],
        },
    ],
    submissions: [{ assignmentId: '1', studentId: 's2' }],
  }