import bcrypt from "bcrypt";
import user from "../models/user.js";
import tokenservice from "../services/tokenservice.js"


// user registration
export async function register(req,res,next) {
    try{
    const {username, password} = req.body;

//Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //create new user
    const User = await user.create({
        username,
        passwordHash: hashedPassword
    });
    res.status(201).json({message: "User Created", User});
}catch(error){
    next(error);
}
};


// user log in
export async function login(req,res,next){
    try{
    const {username, password } = req.body;

//Find user
    const foundUser = await user.findOne({username});
    if(!foundUser){
        return res.status(404).json({message: "User not found"});
    }

//compare password
    const isMatch = await bcrypt.compare(password, foundUser.passwordHash);
    if(!isMatch){
        return res.status(400).json({message: "Wrong password"});
    }

// Generate JsonWebToken
    const token = tokenservice(foundUser);
    res.status(200).json({
        message: "Log in successful", 
        token,
        user_id: user._id
     });
    }catch(error){
        next(error);
    }
};



export default {register, login};

