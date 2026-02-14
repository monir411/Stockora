import { Router } from "express";
import { userController } from "../controllers/user.controllers";


const router = Router();
router.post('/create', userController.createUser)
router.get('/get', userController.getUser)
router.delete('/delete/:id', userController.deleteUser)
router.post('/login', userController.loginUser)

export default router;