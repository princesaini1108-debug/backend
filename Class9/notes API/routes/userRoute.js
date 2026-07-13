import express from 'express'
import { createNote, getNotes, login, signup } from '../controllers/userLogic.js'

const router = express.Router()


router.post('/signup', signup)
router.post('/login',login)
router.post("/create",createNote)
router.get("/getnotes",getNotes)

export default router