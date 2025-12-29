import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    message: String
})

export default mongoose.model( 'Messages', messageSchema)