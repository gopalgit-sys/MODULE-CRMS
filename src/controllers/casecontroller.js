import Case from "../models/case.js";

//Create a case

export async function createCase(req,res, next){
    try{
        const supportCase = await Case.create(req.body);
        res.status(201).json(supportCase);
    }catch(error){
        next(error);
    }
};

//Update a case

export async function updateCase(req,res,next){
    try{
        const id = req.params.id;

        const updateCase = await Case.findByIdAndUpdate(
        id, 
        req.body, 
        {new:true}
    );

    if(!updateCase){
        return res.status(404).json({message:"Case not updated"});
    }
    res.status(200).json({message: "Case updated", data: updateCase});
    }catch(error){
        next(error);
    }
};

export default {createCase, updateCase};