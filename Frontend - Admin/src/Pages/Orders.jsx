import { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import OrderCard from '../Components/OrderCard'

const Orders = () => {

    const [orders, setOrders] = useState([])
    const [product, setproduct] = useState([])
    const [PIDs, setPIDs] = useState([])

    useEffect(() => {
        const fetchOrder = async () => {
            let res = await fetch("http://localhost:3000/getAllOrder")

            let data = await res.json()
            setOrders(data)
            setPIDs(data.map(order => order.productID))
        }

        fetchOrder()
    }, [])

    useEffect(() => {

        if (PIDs.length === 0) return;

        let fetchProduct = async () => {
            try {
                let res = await fetch("http://localhost:3000/orderProduct", {
                    "method": "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        PIDs
                    })
                })

                let data = await res.json()
                setproduct(data)


            } catch (e) {
                console.log("unable to find the product")
            }

        }

        fetchProduct();
    }, [PIDs])


    return (
        <div>
            <Header />

            <main className="mainContainer w-[80%] mx-auto flex flex-col gap-8 my-10">

                <section className="title flex items-center justify-center gap-2 text-5xl font-bold heading-font">
                    <span className='text-[#f7444e]'>
                        Your
                    </span>
                    <span className='custom-red'>
                        Orders
                    </span>
                </section>

                <section className="flex gap-3 flex-wrap">


                    {

                        orders.length > 0

                            ?

                            orders.map(order => {

                                let matchedProdcut = product.find(p => {
                                    return p.id == order.productID
                                })

                                if (!matchedProdcut) return null

                                return (
                                    <OrderCard
                                        key={order._id}
                                        order={order}
                                        product={matchedProdcut}
                                    />
                                )

                            })

                            :

                            <div className=' text-center text-xl font-light italic my-10'>
                                No Order found!.
                            </div>

                    }
                </section>

            </main>

            <Footer />
        </div>
    )
}

export default Orders
