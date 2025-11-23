import mongoose from "mongoose";


const caseScheme = new mongoose.Schema({
    customer_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "customer",
        required: true
    },
    assigned_to:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    status:{
        type: String,
        enum: ["open", "in progress", "closed"],
        default: "open"
    }
});

const Case = mongoose.model("case", caseScheme)

export default Case;
