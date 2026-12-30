const { query } = require("../config/database")

async function blacklistToken(token) {
    await query(
        `INSERT INTO token_blacklist (token)
         VALUES ($1)
         ON CONFLICT (token) DO NOTHING`,
        [token]
    )
}

async function isTokenBlacklisted(token) {
    const result = await query(
        "SELECT 1 FROM token_blacklist WHERE token = $1 LIMIT 1",
        [token]
    )
    return result.rowCount > 0
}

module.exports = {
    blacklistToken,
    isTokenBlacklisted,
}
