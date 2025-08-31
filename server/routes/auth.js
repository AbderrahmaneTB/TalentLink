import { Router } from "express";
import { signup,login,logout,getuser,verifyEmail} from "../controlers/authcontrolers.js";
import verifyuser from "../midelware/mid.js";

const authrouter = Router();

authrouter.post ('/signup',signup);
authrouter.post ('/login',login);
authrouter.post ('/logout',logout);
authrouter.get ('/getuser', verifyuser,getuser);
authrouter.get("/verify/:token", verifyEmail);
export default authrouter; 