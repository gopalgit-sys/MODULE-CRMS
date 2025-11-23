import { Router } from "express";
import usermiddleware from "../middlewares/user.middleware.js";
import {createCustomer, getCustomers} from "../controllers/customerscontroller.js";

const customerRouter = Router();

//Create customer routing
customerRouter.post("/createcustomer", usermiddleware, createCustomer);

//get customer routing
customerRouter.get("/getcustomers", usermiddleware, getCustomers);

export default customerRouter;