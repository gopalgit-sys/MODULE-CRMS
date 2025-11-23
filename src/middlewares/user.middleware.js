import jwt from "jsonwebtoken";


//Router protector

async function usermiddleware (req, res, next){
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({message:"Unauthorized: No token provided"});
        }
        
        const token = authHeader.split(" ")[1];
        if(!token){
        return res.status(401).json({message: "Unauthorized: Invalid token format"});
    }

    //Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
}catch(error){
    res.status(403).json({message: "Invoaid token "});
}
};


export default usermiddleware;
