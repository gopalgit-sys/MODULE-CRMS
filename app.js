import express from "express";
import dotenv from "dotenv";

//FIle imports
import DBCONNECTION from "./src/config/db.config.js"
import userRoutes from "./src/routes/userRoutes.js";
import customerRoutes from "./src/routes/customerRoutes.js";
import caseRoutes from "./src/routes/caseRoutes.js";
import errorHandler from "./src/middlewares/error.middleware.js";


//Env Config
dotenv.config();

//App set up
const app = express();


//Middlewares
app.use(express.json());


//Api endpoints
app.get("/",(req,res)=>{
    res.send("Server is Runninig!");
});

//Routes
app.use("/user", userRoutes);
app.use("/customers", customerRoutes);
app.use("/case", caseRoutes);

//Error hangling
app.use(errorHandler);

//PORTNO
const PORTNO=process.env.PORTNO || 3002;

//DB connection
DBCONNECTION();

//Server runs
app.listen(PORTNO,()=>{
    console.log(`Server is running on PORT ${PORTNO}`);
});
