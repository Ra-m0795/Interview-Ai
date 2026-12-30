const { query, generateId } = require("../config/database")

function mapUser(row) {
    if (!row) return null
    return {
        _id: row.id,
        id: row.id,
        username: row.username,
        email: row.email,
        password: row.password,
        createdAt: row.created_at,
    }
}

async function findUserByEmail(email) {
    const result = await query(
        "SELECT id, username, email, password, created_at FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1",
        [email.trim()]
    )
    return mapUser(result.rows[0])
}

async function findUserByEmailOrUsername(email, username) {
    const result = await query(
        "SELECT id, username, email, password, created_at FROM users WHERE LOWER(email) = LOWER($1) OR LOWER(username) = LOWER($2) LIMIT 1",
        [email.trim(), username.trim()]
    )
    return mapUser(result.rows[0])
}

async function findUserById(id) {
    const result = await query(
        "SELECT id, username, email, password, created_at FROM users WHERE id = $1 LIMIT 1",
        [id]
    )
    return mapUser(result.rows[0])
}

async function createUser({ username, email, password }) {
    const id = generateId()
    const result = await query(
        `INSERT INTO users (id, username, email, password)
         VALUES ($1, $2, $3, $4)
         RETURNING id, username, email, password, created_at`,
        [id, username.trim(), email.trim().toLowerCase(), password]
    )
    return mapUser(result.rows[0])
}

module.exports = {
    findUserByEmail,
    findUserByEmailOrUsername,
    findUserById,
    createUser,
}
