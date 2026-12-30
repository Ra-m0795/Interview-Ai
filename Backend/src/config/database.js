const mongoose = require("mongoose")

let cached = global.__mongooseConnection

if (!cached) {
    cached = global.__mongooseConnection = { conn: null, promise: null }
}

async function connectToDB() {
    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn
    }

    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI environment variable is not set")
    }

    if (!cached.promise || mongoose.connection.readyState === 0) {
        cached.promise = mongoose
            .connect(process.env.MONGODB_URI, {
                bufferCommands: false,
            })
            .then((mongooseInstance) => {
                console.log("Connected to Database")
                return mongooseInstance
            })
            .catch((err) => {
                cached.promise = null
                throw err
            })
    }

    cached.conn = await cached.promise
    return cached.conn
}

module.exports = connectToDB