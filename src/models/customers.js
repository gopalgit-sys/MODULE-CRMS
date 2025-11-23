import mongoose from "mongoose";

const customersScheme = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    contact_info:{
        email : {type: String},
        phone: {type: String}
    },
    status:{
        type: String,
        default: "active"
    }
});

const Customers = mongoose.model("customers", customersScheme);
export default Customers;