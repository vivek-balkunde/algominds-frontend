// Simple localStorage-based mock API.
// Not production-grade; designed for frontend development and demo.


const KEY = 'lms_mock_db_v1'


const defaultData = {
    users: [
        { id: 'u1', name: 'Demo Student', email: 'demo@lms.com', password: 'demo123', role: 'student' }
    ],
    books: [
        { id: 'b1', title: 'Intro to Algorithms', author: 'Cormen', desc: 'Classic algorithms book', available: true },
        { id: 'b2', title: 'Learning React', author: 'Alex Banks', desc: 'Modern React patterns', available: true }
    ],
    assignments: [
        { id: 'a1', title: 'Math HW 1', due: '2025-10-05', status: 'open' },
        { id: 'a2', title: 'React Project', due: '2025-11-01', status: 'open' }
    ],
    notices: [
        { id: 'n1', title: 'Campus closed on Oct 2', body: 'Public holiday - no classes' }
    ],
    quizzes: [
        { id: 'q1', title: 'JS Basics', questions: 10, open: true }
    ],
    competitions: [
        { id: 'c1', title: 'Hackathon 2025', date: '2025-12-10', prize: '₹50,000' }
    ],
    events: [
        { id: 'e1', title: 'Orientation', date: '2025-09-01', type: 'past' },
        { id: 'e2', title: 'Tech Talk', date: '2025-10-25', type: 'upcoming' }
    ],
    session: null
}


function read() {
    const raw = localStorage.getItem(KEY)
    if (!raw) return JSON.parse(JSON.stringify(defaultData))
    try { return JSON.parse(raw) } catch (e) { return JSON.parse(JSON.stringify(defaultData)) }
}


function write(db) {
    localStorage.setItem(KEY, JSON.stringify(db))
}

export const mockApi = {
    seedIfEmpty() {
        const raw = localStorage.getItem(KEY)
        if (!raw) write(defaultData)
    },
    getCurrentUser() {
        const db = read()
        return db.session || null
    },
    login(email, password) {
        return new Promise((res, rej) => {
            setTimeout(() => {
                const db = read()
                const u = db.users.find(x => x.email === email && x.password === password)
                if (!u) return rej(new Error('Invalid credentials'))
                db.session = { id: u.id, name: u.name, email: u.email, role: u.role }
                write(db)
                res(db.session)
            }, 400)
        })
    },
    logout() {
        const db = read(); db.session = null; write(db)
    },
    register({ name, email, password }) {
        return new Promise((res, rej) => {
            setTimeout(() => {
                const db = read()
                if (db.users.find(u => u.email === email)) return rej(new Error('Email already used'))
                const id = 'u' + (db.users.length + 1)
                const u = { id, name, email, password, role: 'student' }
                db.users.push(u)
                db.session = { id: u.id, name: u.name, email: u.email, role: u.role }
                write(db)
                res(db.session)
            }, 450)
        })
    },
    listBooks() {
        return new Promise(res => setTimeout(() => res(read().books), 200))
    },
    listAssignments() {
        return new Promise(res => setTimeout(() => res(read().assignments), 200))
    },
    listNotices() {
        return new Promise(res => setTimeout(() => res(read().notices), 200))
    },
    listQuizzes() {
        return new Promise(res => setTimeout(() => res(read().quizzes), 200))
    },
    listCompetitions() {
        return new Promise(res => setTimeout(() => res(read().competitions), 200))
    },
    listEvents() {
        return new Promise(res => setTimeout(() => res(read().events), 200))
    }
}