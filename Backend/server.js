require("dotenv").config()

const app = require("./src/app")
const connectToDB = require("./src/config/database")

const PORT = process.env.PORT || 3000

if (require.main === module) {
    connectToDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server is running on port ${PORT}`)
            })
        })
        .catch((err) => {
            console.error("Failed to connect to database:", err)
            process.exit(1)
        })
}

module.exports = app






