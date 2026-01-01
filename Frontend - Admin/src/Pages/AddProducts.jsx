import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useState, useEffect } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';

const AddProducts = () => {

    const [productDetail, setproductDetail] = useState({
        title: "",
        description: "",
        category: "",
        returnPolicy: "",
        price: "",
        discountPercentage: "",
        stock: "", //num
        sku: "",
        images: "",
        thumbnail: "",
    })


    const handleChange = (e) => {
        const { name, value } = e.target


        setproductDetail({
            ...productDetail,
            [name]: value
        })
    }

    const handleAddProduct = async () => {
        if (productDetail.title != "" || productDetail.description != "" || productDetail.category != "" || productDetail.returnPolicy != "" || productDetail.price != "" || productDetail.discountPercentage != "" || productDetail.stock != "" || productDetail.sku != "" || productDetail.images != "" || productDetail.thumbnail != "") {
            console.log(productDetail)

            let res = await fetch("http://localhost:3000/addProduct", {
                "method": "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(productDetail)
            })

            let added = await res.json()
            console.log(added)

            if (added) {
                toast.success('Product Added Successfully!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            }

        } else {
            toast.error('Unable to add the product!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
        }
    }

    return (
        <div>
            <Header />
            <main className='w-[90%] sm:w-[70%] lg:w-[50%] mx-auto'>

                <div className="title flex items-center justify-center gap-2 text-5xl font-bold heading-font my-10">
                    <span>
                        Add
                    </span>
                    <span className='text-[#f7444e]'>
                        Product
                    </span>
                </div>

                <div className="right w-full shadow-sm rounded-xl flex flex-col p-5 gap-1 my-10">

                    <label htmlFor="">Product Title:</label>
                    <input
                        name="title"
                        value={productDetail.title}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Description:</label>
                    <input
                        name="description"
                        value={productDetail.description}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />


                    <label htmlFor="">Product Category:</label>
                    <input
                        name="category"
                        value={productDetail.category}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Return Policy:</label>
                    <input
                        name="returnPolicy"
                        value={productDetail.returnPolicy}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Price:</label>
                    <input
                        name="price"
                        value={productDetail.price}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Discount Percentage:</label>
                    <input
                        name="discountPercentage"
                        value={productDetail.discountPercentage}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Stock:</label>
                    <input
                        name="stock"
                        value={productDetail.stock}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Sku:</label>
                    <input
                        name="sku"
                        value={productDetail.sku}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Images "Link Only":</label>
                    <input
                        name="images"
                        value={productDetail.images}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Product Thumbnail "Link Only":</label>
                    <input
                        name="thumbnail"
                        value={productDetail.thumbnail}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />


                    <button onClick={handleAddProduct} className="bg-[#f7444e] w-full rounded-sm cursor-pointer text-white p-3 my-4">
                        Add Product
                    </button>

                </div>
            </main>
            <Footer />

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
                theme="light"
                transition={Bounce}
            />

        </div>
    )
}

export default AddProducts
