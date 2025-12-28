import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema({
    userID: String,
    productID: Number,
})

export default mongoose.model("Wishlist", wishlistSchema)