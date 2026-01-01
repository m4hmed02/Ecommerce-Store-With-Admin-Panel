import { useParams } from "react-router-dom"
import { useContext, useEffect, useState, useRef } from "react"
import { UserContext } from "../context/UserContext"
import { useNavigate } from "react-router-dom"
import Header from "../Components/Header"
import Footer from "../Components/Footer"
import { ToastContainer, toast, Bounce } from 'react-toastify';

const Checkout = () => {

    const navigate = useNavigate()
    const { id, qty } = useParams()

    const pid = id
    console.log(pid)

    const { user, loading } = useContext(UserContext)
    const [product, setproduct] = useState({})
    const [formData, setformData] = useState({
        userID: "",
        productID: String(pid),
        qty: Number(qty),
        name: "",
        email: "",
        city: "",
        district: "",
        address: "",
        postalCode: "",
        phone: ""
    })


    useEffect(() => {
        if (!loading && user === null) {
            navigate("/", { replace: true })
        }
    }, [loading, user])

    useEffect(() => {
        if (user && id) {
            setformData(prev => ({
                ...prev,
                userID: user.userId,
                productID: id,
                qty: Number(qty) || 1
            }))
        }
    }, [user, id, qty])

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

    const handleChange = (e) => {
        const { name, value } = e.target

        setformData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmitForm = async () => {

        if (formData.name == "" || formData.email == "" || formData.city == "" || formData.district == "" || formData.address == "" || formData.postalCode == "" || formData.phone == "") {

            toast.error('Fill the Fields!', {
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

        } else {

            let orderPalced = await fetch("http://localhost:3000/placeOrder", {
                "method": "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    formData
                })
            })

            if (orderPalced) {
                toast.success('Order Successfully Placed!', {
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
            } else {
                toast.error('Unable to place your Order!', {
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
    }

    return (
        <main>

            <Header />

            <div className="mainContainer w-[95%] lg:w-[80%]  mx-auto my-15 flex flex-col sm:flex-row gap-2">

                <div className="left w-full">
                    <img
                        src={product.images?.[0]}
                        alt="product"
                        className="w-full rounded-xl my-2"
                    />
                </div>

                <div className="right w-full shadow-sm rounded-xl flex flex-col p-5 gap-1">

                    <label htmlFor="">Name:</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Email:</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">City:</label>
                    <input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">District:</label>
                    <input
                        name="district"
                        value={formData.district}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Delivery Address:</label>
                    <input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="text"
                    />

                    <label htmlFor="">Postal Code:</label>
                    <input
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]" type="number"
                    />

                    <label htmlFor="">Phone #:</label>
                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="number"
                        className="p-2 rounded-md bg-gray-100  focus:outline-none focus:ring-2 focus:ring-[#f7444e]"
                    />


                    <button onClick={handleSubmitForm} className="bg-[#f7444e] w-full rounded-sm cursor-pointer text-white p-3 my-4">
                        Confirm Order
                    </button>

                </div>

            </div>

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

        </main>
    )
}

export default Checkout
