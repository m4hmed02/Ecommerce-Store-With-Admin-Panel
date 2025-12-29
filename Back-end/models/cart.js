import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    userID: String,
    productID: String,
})

export default mongoose.model("Cart", cartSchema)