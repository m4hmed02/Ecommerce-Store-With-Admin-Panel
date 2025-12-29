import mongoose from "mongoose";

const pendingOrderSchmea = new mongoose.Schema({
    userID: String,
    productID: String,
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