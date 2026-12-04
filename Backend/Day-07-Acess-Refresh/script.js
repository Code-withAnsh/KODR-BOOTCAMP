const app = require("./src/app.js")
const connectDB = require("./src/config/db.js")

const startServer = async () => {
    try {
        await connectDB()

        app.listen(3000, () => {
            console.log("server is running on port 3000")
        })
    } catch (error) {
        console.error("Database connection failed:", error.message)
        process.exitCode = 1
    }
}

startServer()