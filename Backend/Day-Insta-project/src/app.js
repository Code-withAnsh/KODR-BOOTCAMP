const express = require("express")

const authRoutes = require("./routes/auth.routes")
const postRoutes = require("./routes/post.routes")
const userRoutes = require("./routes/user.routes")
const commentRoutes = require("./routes/comment.routes")    
const app = express()

app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/posts",postRoutes)
app.use("/api/users",userRoutes)
app.use("/api/comments",commentRoutes)

module.exports = app