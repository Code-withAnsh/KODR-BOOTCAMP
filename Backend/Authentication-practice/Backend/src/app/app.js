import cookieParser from 'cookie-parser';
import authRoutes from "../routers/auth.routes.js"
import express from 'express'
const app = express()
app.use(express.json());
app.use(cookieParser())
app.use("/api/auth",authRoutes)

export default app;