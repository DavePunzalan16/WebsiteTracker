import express from "express";
import { login, register, getUser } from "../controllers/authController.js";
import auth from "../middleware/auth.js";
import { get } from "mongoose";

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/user', auth, getUser); 

export default authRouter;