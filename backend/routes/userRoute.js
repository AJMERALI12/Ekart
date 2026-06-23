import express from 'express';
import { registerUser, verify, reVerify,login, logout, forgotPassword, verifyOTP, changePassword, allUser, getUserById,  } from '../controller/userController.js';
import { isAdmin, isAuthenticated } from '../middleware/isAuthenticated.js';



const router=express.Router();

router.post('/register',registerUser)
router.post('/verify',verify)
router.post("/reverify", reVerify);
router.post('/login',login);
router.post('/logout',isAuthenticated, logout);
router.post('/forgotPassword',forgotPassword);
router.post('/verify-otp/:email', verifyOTP);
router.post('/change-password/:email', changePassword)
router.get('/all-user', isAuthenticated, isAdmin, allUser)
router.get('/get-user/:userId',getUserById)


export default router;