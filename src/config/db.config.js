import mongoose from "mongoose";
import { config } from "dotenv";

//Env
config();

//Connect with Database
const DBCONNECTION = async ()=>{
    try{
        await mongoose.connect(process.env.MongoDB_Atlas);
        console.log("DB connection successfully");
    }catch(error){
        console.error("DB connection failed", error.message);
        process.exit(1);
    }
};

export default DBCONNECTION;