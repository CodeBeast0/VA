import express from "express"
import { Login, logOut, signUp } from "../controllers/auth.js"

const authRouter=express.Router()

authRouter.post("/signup",signUp);
authRouter.post("/login",Login);
authRouter.post("/logout",logOut);

export default authRouter