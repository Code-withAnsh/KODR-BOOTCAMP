const express = require("express")
const router = express.Router()
router.post('/me')
router.post("/register")

router.post("/login")
router.post("/logout")
router.post("/reset-password")
router.post("/update-password")
