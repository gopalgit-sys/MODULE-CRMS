import { Router } from "express";
import { register, login} from "../controllers/usercontroller.js";

const userRouter = Router();

//Register routing
userRouter.post("/register",register);

//Login routing
userRouter.post("/login", login);

export default userRouter;