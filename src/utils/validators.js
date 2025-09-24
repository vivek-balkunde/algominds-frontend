export function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email)
}


export function validatePassword(p) {
    return p && p.length >= 6
}