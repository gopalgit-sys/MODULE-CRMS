import Customer from "../models/customers.js";


//Create customers
export async function createCustomer (req,res,next){
    try{
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
    }catch(error){
        next(error);
    }
};

//Get all customers
export async function getCustomers (req,res,next){
    try{
    const customers = await Customer.find();
    res.json(customers); 
    }catch(error){
        next(error);
    }
};



export default {createCustomer, getCustomers};
