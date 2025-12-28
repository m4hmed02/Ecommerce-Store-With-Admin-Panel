import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    userID: String,
    productID: Number,
})

export default mongoose.model("Cart", cartSchema)