import express from 'express'
import { createRoom, joinRoom, getUserRooms } from '../controllers/roomController.js'
import protect from '../middlewares/authMiddlewares.js'
const router = express.Router()

router.post('/',protect,createRoom)
router.post('/join',protect,joinRoom)
router.get('/',protect,getUserRooms)

export default router