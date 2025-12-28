import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  id: Number,
  title: String,
  description: String,
  category: String,
  returnPolicy: String,
  price: Number,
  discountPercentage: Number,
  rating: Number,
  stock: Number,
  sku: String,
  images: [String],
  thumbnail: String,
});

const Products = mongoose.model("Product", productSchema);

export default Products;
