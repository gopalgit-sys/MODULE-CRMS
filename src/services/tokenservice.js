import jwt from "jsonwebtoken";

const generateToken = (user)=>{
    return jwt.sign(
        {user_id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET || "my secret",
        {expiresIn: "1d"}
    );
};

export default generateToken;