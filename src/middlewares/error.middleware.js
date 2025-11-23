//Error handling
const  errorHandler = (error, req, res, next)=>{
    console.error(" Server Error", error.message);
    res.status(500).json({message: error.message});
};


export default errorHandler;