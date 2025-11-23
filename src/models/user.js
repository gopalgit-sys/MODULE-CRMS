import mongoose from "mongoose";


const userScheme = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    },
    passwordHash:{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum: ["admin", "client", "user"],
        default: "user",
        required: true,
    }
});

const User = mongoose.model("user", userScheme);


export default User;