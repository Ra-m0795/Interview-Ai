const crypto = require("crypto")
const { Pool } = require("pg")

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function getDatabaseUrl() {
    return (
        process.env.DATABASE_URL ||
        process.env.POSTGRES_URL ||
        process.env.POSTGRES_PRISMA_URL ||
        process.env.POSTGRES_URL_NON_POOLING ||
        ""
    )
}

function isLocalDatabaseUrl(url) {
    return /localhost|127\.0\.0\.1/i.test(url) || /sslmode=disable/i.test(url)
}

function normalizeConnectionString(rawUrl) {
    try {
        const parsed = new URL(rawUrl)
        // Strip sslmode so pg's connection-string parser does not override explicit SSL options
        // (avoids self-signed certificate errors with Supabase/Neon poolers in pg v8.x).
        parsed.searchParams.delete("sslmode")
        return parsed.toString()
    } catch {
        return rawUrl
    }
}

function getPool() {
    if (!global.__pgPool) {
        const rawUrl = getDatabaseUrl()
        if (!rawUrl) {
            throw new Error(
                "Database not configured. Set DATABASE_URL or POSTGRES_URL in your Vercel Environment Variables."
            )
        }

        const isLocal = isLocalDatabaseUrl(rawUrl)
        global.__pgPool = new Pool({
            connectionString: isLocal ? rawUrl : normalizeConnectionString(rawUrl),
            ssl: isLocal ? false : { rejectUnauthorized: false },
            max: 5,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 10000,
        })
    }

    return global.__pgPool
}

async function initSchema(pool) {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id UUID PRIMARY KEY,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `)

    await pool.query(`
        CREATE TABLE IF NOT EXISTS token_blacklist (
            id BIGSERIAL PRIMARY KEY,
            token TEXT NOT NULL UNIQUE,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `)

    await pool.query(`
        CREATE TABLE IF NOT EXISTS interview_reports (
            id UUID PRIMARY KEY,
            user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            title TEXT NOT NULL,
            job_description TEXT NOT NULL,
            resume TEXT NOT NULL DEFAULT '',
            self_description TEXT NOT NULL DEFAULT '',
            match_score INTEGER NOT NULL DEFAULT 0,
            technical_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
            behavioral_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
            skill_gaps JSONB NOT NULL DEFAULT '[]'::jsonb,
            preparation_plan JSONB NOT NULL DEFAULT '[]'::jsonb,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `)

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_interview_reports_user_created
        ON interview_reports (user_id, created_at DESC);
    `)
}

async function connectToDB() {
    const pool = getPool()

    if (!global.__pgInitPromise) {
        global.__pgInitPromise = initSchema(pool).catch((err) => {
            global.__pgInitPromise = null
            throw err
        })
    }

    await global.__pgInitPromise
    return pool
}

async function query(text, params) {
    const pool = await connectToDB()
    return pool.query(text, params)
}

function isValidUuid(value) {
    return typeof value === "string" && UUID_REGEX.test(value)
}

function generateId() {
    return crypto.randomUUID()
}

module.exports = {
    connectToDB,
    getDatabaseUrl,
    query,
    isValidUuid,
    generateId,
}
