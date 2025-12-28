import mongoose from "mongoose";

const pendingOrderSchmea = new mongoose.Schema({
    userID: String,
    productID: Number,
    qty: Number,
    productID: Number,
    qty: Number,
    name: String,
    email: String,
    city: String,
    district: String,
    address: String,
    postalCode: Number,
    phone: Number
})

export default mongoose.model("pendingOrder", pendingOrderSchmea)