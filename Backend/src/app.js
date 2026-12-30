const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const { connectToDB, getDatabaseUrl } = require("./config/database")

const app = express()

app.set("trust proxy", 1)

const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://localhost:4173",
])

if (process.env.CLIENT_URL) {
    process.env.CLIENT_URL.split(",")
        .map((origin) => origin.trim().replace(/\/$/, ""))
        .filter(Boolean)
        .forEach((origin) => allowedOrigins.add(origin))
}

if (process.env.VERCEL_URL) {
    allowedOrigins.add(`https://${process.env.VERCEL_URL}`)
}

if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowedOrigins.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
}

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true)
        const normalized = origin.replace(/\/$/, "")
        if (allowedOrigins.has(normalized)) {
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

app.get("/api/health", async (req, res) => {
    const databaseConfigured = Boolean(getDatabaseUrl())
    let databaseConnected = false
    let databaseError = null

    if (databaseConfigured) {
        try {
            await connectToDB()
            databaseConnected = true
        } catch (err) {
            databaseError = err.message
        }
    }

    res.status(200).json({
        status: "ok",
        node: process.version,
        databaseConfigured,
        databaseConnected,
        databaseError,
        jwtSecretConfigured: Boolean(process.env.JWT_SECRET),
        aiConfigured: Boolean(process.env.GOOGLE_GENAI_API_KEY),
        timestamp: new Date().toISOString()
    })
})

app.use("/api", async (req, res, next) => {
    try {
        await connectToDB()
        next()
    } catch (err) {
        console.error("Database connection error:", err)
        res.status(500).json({
            message: err.message || "Database connection failed"
        })
    }
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

/* global error handler */
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err)

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ message: "File too large. Maximum allowed size is 3MB." })
    }

    if (err.code === "23505") {
        return res.status(400).json({ message: "Account already exists with this email address or username" })
    }

    if (err.message === "Not allowed by CORS") {
        return res.status(403).json({ message: err.message })
    }

    const status = err.status || err.statusCode || 500
    res.status(status).json({
        message: err.message || "Internal server error"
    })
})

module.exports = app
