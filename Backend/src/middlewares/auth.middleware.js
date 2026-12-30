const jwt = require("jsonwebtoken")
const { isTokenBlacklisted } = require("../models/blacklist.model")

async function authUser(req, res, next) {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "JWT_SECRET environment variable is not set"
        })
    }

    const blacklisted = await isTokenBlacklisted(token)

    if (blacklisted) {
        return res.status(401).json({
            message: "Token is invalid."
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch {
        return res.status(401).json({
            message: "Invalid token."
        })
    }
}

module.exports = { authUser }
