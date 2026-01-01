import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const ProductDetail = () => {

  const navigate = useNavigate()
  const { id } = useParams();

  const [qty, setqty] = useState(1)

  const [product, setproduct] = useState({})
  const { user, loading } = useContext(UserContext)
  console.log(user)

  useEffect(() => {
    if (!loading && user === null) {
      navigate("/", { replace: true })
    }
  }, [loading, user])


  useEffect(() => {
    let fetchProduct = async () => {
      try {
        let res = await fetch("http://localhost:3000/specficProduct", {
          "method": "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ "id": id })
        })

        const product = await res.json()
        setproduct(product)

      } catch (e) {
        console.log("unable to find the product")
      }

    }

    fetchProduct();

  }, [])


  const addToWishlistHandler = async () => {
    let res = await fetch("http://localhost:3000/addToWishList", {
      "method": "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "productID": id,
        "userID": user.userId
      })
    })

    let saved = await res.json()
    console.log(saved.status)
    if (saved.status) {

      toast.success('Product Added To Wishlist!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }

  }

  const increaseQtyHandler = ()=>{
    setqty(qty + 1)
  }
  const decreaaseQtyHandler = ()=>{
    if(qty > 1){
      setqty(qty - 1)
    }
  }


  const addToCartHandler = async () => {
    let res = await fetch("http://localhost:3000/addToCart", {
      "method": "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "productID": id,
        "userID": user.userId
      })
    })

    let saved = await res.json()
    console.log(saved.status)
    if (saved.status) {

      toast.success('Product Added To Cart!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }

  }

  const buyNowHandler = () => {
    navigate(`/checkout/${id}/${qty}`)
  }


  return (
    <div>
      <Header />

      {/* main Container */}
      <div className="w-[90%] lg:w-[70%] mx-auto gap-5 flex flex-col sm:flex-row my-5">

        {/* Left side */}
        <div className="left w-full flex flex-wrap justify-center  relative">

          <img
            src={product.images?.[0]}
            alt="product"
            className="w-full rounded-2xl my-2"
          />

          <div className="imageButtons absolute inset-0 flex justify-between items-center px-2 z-10">

            <img className="top-1/2 -translate-y-1/2 left-2" src="./icons/leftArrow.svg" alt="" />
            <img className="top-1/2 -translate-y-1/2 right-2" src="./icons/right.svg" alt="" />

          </div>

        </div>

        {/* Right Side */}
        <div className="right w-full flex flex-col justify-center gap-3">

          <div className="productTitle text-4xl font-medium text-black/50">
            {product.title}
          </div>

          <div className="disc">
            {product.description}
          </div>

          <div className="price text-xl text-black/50">

            <div className="price font-medium">
              Price: {product.price}$
            </div>

            <div className="discount font-medium">
              Discount: 10%
            </div>

          </div>

          {/* Quantity */}
          <div className="quantity flex flex-col gap-2">

            <div className="discount font-medium text-black/50 text-xl">
              Quantity:
            </div>

            <div className=" flex gap-2">
              <div className="qtyButtons w-full flex">


                <button onClick={decreaaseQtyHandler} className="bg-[#f7444e] w-full text-white p-3">
                  -
                </button>

                <div className="qty w-full border border-[#f7444e] text-[#f7444e] text-center flex items-center justify-center text-xl">
                  {qty}
                </div>

                <button onClick={increaseQtyHandler} className="bg-[#f7444e] w-full text-white p-3">
                  +
                </button>
              </div>

              <button onClick={buyNowHandler} className="bg-[#f7444e] w-full rounded-sm cursor-pointer text-white p-3">
                Buy Now
              </button>


            </div>


          </div>

          {/* Return Policy */}
          <div className="returnPolicy flex flex-col gap-2">

            <div className="discount font-medium text-black/50 text-xl">
              Return Policy:
            </div>

            <div className="Policy">
              {product.returnPolicy}
            </div>
          </div>

          <div className="buttons w-full flex gap-1">

            <button onClick={addToCartHandler} className="bg-[#f7444e] w-full rounded-sm cursor-pointer text-white p-3">
              Add To Cart
            </button>

            <button onClick={addToWishlistHandler} className="bg-[#f7444e] w-full rounded-sm cursor-pointer text-white p-3">
              Add To Wishlist
            </button>

          </div>

        </div>

      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <Footer />
    </div>
  );
};

export default ProductDetail;
