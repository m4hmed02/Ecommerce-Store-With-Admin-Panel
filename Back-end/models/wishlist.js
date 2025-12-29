import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema({
    userID: String,
    productID: String,
})

export default mongoose.model("Wishlist", wishlistSchema)