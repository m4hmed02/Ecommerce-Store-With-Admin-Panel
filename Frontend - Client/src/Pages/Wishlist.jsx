import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/UserContext'
import ProductsCard from '../Components/ProductsCard'
import { useNavigate } from 'react-router-dom'

const Wishlist = () => {
    
    const navigate = useNavigate()

    const { user, loading } = useContext(UserContext)

    const [products, setProducts] = useState([])

    
    useEffect(() => {
        if (!loading && user === null) {
            navigate("/", { replace: true })
        }
    }, [loading, user])

    useEffect(() => {

        const findProducts = async () => {

            if (!user?.userId) return

            const res = await fetch('http://localhost:3000/findWishlist', {
                "method": "POST",
                "headers": {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "userID": user.userId
                })
            })

            let wishlist = await res.json()

            setProducts(wishlist)
        }
        findProducts()
    }, [user])



    return (
        <div>
            <Header />

            <main className='w-[80%] mx-auto flex flex-col gap-8 my-10'>

                <section className="title flex items-center justify-center gap-2 text-3xl sm:text-5xl font-bold heading-font">
                    <span className='text-[#f7444e]'>
                        Your
                    </span>
                    <span className='custom-red'>
                        Wishlist
                    </span>
                </section>

                <section className="products w-full flex flex-wrap gap-3 justify-center">

                    {

                        products.length > 0

                            ?

                            products.map(p => (
                                <ProductsCard
                                    key={p.id}
                                    id={p.id}
                                    title={p.title}
                                    price={p.price}
                                    image={p.thumbnail}
                                />
                            ))

                            :

                            <div className=' text-center text-xl font-light italic my-10'>
                                Oops! No product found in your wishlist.
                            </div>

                    }
                </section>

            </main>

            <Footer />
        </div>
    )
}

export default Wishlist
