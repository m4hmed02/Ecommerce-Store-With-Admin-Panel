import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useEffect, useState } from 'react'
import ProductsCard from '../Components/ProductsCard'

const Home = () => {


    const [productsList, setproductsList] = useState([])

    useEffect(() => {
        fetch("http://localhost:3000/getProducts")
            .then(res => res.json())
            .then(data => {
                setproductsList(data)
            }).catch(err => console.error(err))


    }, [])


    return (
        <div>
            <Header />

            <section className="products w-[80%] mx-auto flex flex-col gap-10 my-20">

                <div className="title flex items-center justify-center gap-2 text-4xl lg:text-5xl font-bold heading-font">
                    <span>
                        All
                    </span>
                    <span className='text-[#f7444e]'>
                        Products
                    </span>
                </div>

                <div className=" w-[90%] lg:w-[80%] mx-auto overflow-hidden flex flex-wrap gap-2 justify-center">

                    {productsList.map((item) => (
                        <ProductsCard
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            price={item.price}
                            image={item.thumbnail}
                        />
                    ))}
                </div>

            </section>



            <Footer />
        </div>
    )
}

export default Home
