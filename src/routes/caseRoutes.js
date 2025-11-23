import { Router } from "express";
import usermiddleware from "../middlewares/user.middleware.js";
import {createCase, updateCase} from "../controllers/casecontroller.js";

const caseRouter = Router();

//  create case routing
caseRouter.post("/", usermiddleware, createCase);

//update case routing
caseRouter.patch("/:id", usermiddleware, updateCase);

export default caseRouter;