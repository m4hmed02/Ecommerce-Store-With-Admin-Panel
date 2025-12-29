import express from 'express';
import mongoose from 'mongoose';
import cors from "cors";
import { v4 as uuidv4 } from 'uuid'
import User from './models/users.js'
import Products from './models/products.js'
import Wishlist from './models/wishlist.js';
import Cart from './models/cart.js'
import pendingOrder from './models/pendingOrder.js';
import Messages from './models/messages.js'

const app = express();
const port = 3000;

app.use(express.json())
app.use(cors())

await mongoose.connect('mongodb://localhost:27017/eshop')

// This will register the new user
app.post('/registerUser', async (req, res) => {

  let userDetail = {
    userID: uuidv4(),
    userEmail: req.body.userEmail,
    userPassowrd: req.body.userPassowrd,
    userName: req.body.userName
  }

  let newUser = new User(userDetail)
  try {
    newUser.save()
  } catch (e) {
    console.log("unable to register the new user")
  }
});
// This will find the registered user
app.post('/findUser', async (req, res) => {

  try {
    let specficUser = await User.findOne({
      userEmail: req.body.userEmail,
      userPassowrd: req.body.userPassowrd
    });

    if (specficUser) {
      res.send({
        found: true,
        user: {
          userId: specficUser._id,
          userEmail: specficUser.userEmail,
          userPassowrd: specficUser.userPassowrd,
          userName: specficUser.userName
        }
      });
    } else {
      res.send({
        found: false,
      });
    }
  } catch (e) {
    console.log("Unable to find the user", e);
    res.status(500).send({
      found: false,
    });
  }

});


// this will get all the products from database
app.get("/getProducts", async (req, res) => {
  try {
    let products = await Products.find()
    res.send(products)
  } catch (e) {
    console.log("Unable to fetch the products from the database", e)
  }
})

app.post("/specficProduct", async (req, res) => {
  try {
    let product = await Products.findOne({ "id": req.body.id })
    console.log(req.body.id)
    res.send(product)
  } catch (e) {
    console.log("unable to find the specfic product", e)
  }
})


// Wishlist List Realated End Points
app.post("/addToWishList", async (req, res) => {

  let product = new Wishlist({
    userID: req.body.userID,
    productID: req.body.productID,
  })

  try {
    await product.save()
    res.send({
      "status": true
    })
    console.log("Product Saved To Wishlist")
  } catch (e) {
    console.log("Unable to add to wishlist ", e)
  }
})

app.post("/findWishlist", async (req, res) => {

  let userWishlist = await Wishlist.find({ userID: req.body.userID })

  let productIds = userWishlist.map(item => item.productID)

  let products = await Products.find({
    id: { $in: productIds }
  })

  try {
    res.send(products)
    console.log("successfully find wishlist product  for : ", req.body.userID)
  } catch (e) {
    console.log("Unable to find wishlist product  for : ", req.body.userID)
  }

})



// Cart Related End Points
app.post("/addToCart", async (req, res) => {

  let product = new Cart({
    userID: req.body.userID,
    productID: req.body.productID,
  })

  try {
    await product.save()
    res.send({
      "status": true
    })
    console.log("Product Saved To Cart")
  } catch (e) {
    console.log("Unable to add to cart ", e)
  }
})

app.post("/findCart", async (req, res) => {

  let userCart = await Cart.find({ userID: req.body.userID })

  let productIds = userCart.map(item => item.productID)

  let products = await Products.find({
    id: { $in: productIds }
  })

  try {
    res.send(products)
    console.log("successfully find cart product  for : ", req.body.userID)
  } catch (e) {
    console.log("Unable to find cart product  for : ", req.body.userID)
  }

})


app.post('/placeOrder', (req, res) => {
  try {
    let Order = new pendingOrder(req.body.formData);
    Order.save()
    res.send(true)
  } catch (e) {
    console.log("unable to save ", e)
    res.send(false)
  }
})

app.post('/findOrders', async (req, res) => {
  try {
    let orders = await pendingOrder.find({
      userID: req.body.userID
    })
    res.send(orders)
  } catch (e) {
    console.log("Unable to find the Orders", e)
  }
})

app.post("/orderProduct", async (req, res) => {
  try {

    let userOrderProducts = await Products.find({
      id: { $in: req.body.PIDs }
    })

    res.send(userOrderProducts)

  } catch (e) {
    console.log("Unable to fetch these products", e)
  }
})



app.post("/addProduct", async (req, res) => {

  try {
    let product = new Products({
      id: uuidv4(),
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      returnPolicy: req.body.returnPolicy,
      price: req.body.price,
      discountPercentage: req.body.discountPercentage,
      rating: 0,
      stock: req.body.stock,
      sku: req.body.sku,
      images: req.body.images,
      thumbnail: req.body.thumbnail,
    })

    res.send(true)
    await product.save()

  } catch (e) {
    console.log("Unable to Add Product ", e)
  }

})

app.get("/getAllOrder", async (req, res) => {
  try {
    let orders = await pendingOrder.find()
    res.send(orders)
  } catch (e) {
    console.log("Unable to fetch orders", e)
  }
})

app.post("/userMessage", async (req, res)=>{
  try{
    let userMessage = new Messages(req.body)
    await userMessage.save()
    res.send({ status: true })
    console.log("Message saved:", userMessage)
  }catch(e){
    res.send({ status: false })
    console.log(e)
  }
})

app.get("/getMessages", async (req, res)=>{
  try{
    let messages = await Messages.find()
    res.send(messages)
  }catch(e){
    console.log("Unable to fetch all messages ", e)
  }
})

app.listen(port, () => {
  console.log(`e-shop server in listening on port ${port}`);
});
