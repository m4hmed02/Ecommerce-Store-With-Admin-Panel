import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userId: Number,
    userEmail: String,
    userPassowrd: String,
    userName: String
})

export default mongoose.model('User', userSchema)