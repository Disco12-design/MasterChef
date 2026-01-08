
import express from 'express'
import { loginAdmin } from '../controllers/adminController.js'
// import authMiddleware from '../middleware/auth.js'

const adminRouter = express.Router()

adminRouter.post('/login',loginAdmin)

export default adminRouter
