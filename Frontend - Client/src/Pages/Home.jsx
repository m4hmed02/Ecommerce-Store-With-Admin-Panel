import { useState, useEffect } from 'react'
import Header from '../Components/Header'
import WhyCards from '../Components/WhyCards'
import sliderbg from '../assets/slider-bg.jpg'
import cover2 from '../assets/cover2.png'
import ProductsCard from '../Components/ProductsCard'
import Footer from '../Components/Footer'
import { useContext } from 'react'
import {UserContext} from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

const Home = () => {


  const [productsList, setproductsList] = useState([])
  const {user, loading} = useContext(UserContext)

  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://localhost:3000/getProducts")
      .then(res => res.json())
      .then(data => {
        setproductsList(data)
      }).catch(err => console.error(err))


  }, [])

  useEffect(() => {
    if(!loading && user === null){
      navigate("/",{replace: true})
    }
  }, [loading, user])
  

  const testimonials = [
    {
      name: "Ayesha Khan",
      role: "Verified Customer",
      image: "https://i.pravatar.cc/150?img=48",
      message: "Product bilkul waisa hi tha jaisa pictures me dikh raha tha. Delivery bhi time se hogayi. Bohat pasand aya!"
    },
    {
      name: "Hamza Malik",
      role: "Verified Customer",
      image: "https://i.pravatar.cc/150?img=33",
      message: "Quality top-notch hai bhai. Pehle doubt tha lekin product milte hi trust ban gaya. Definitely phir order karun ga."
    },
    {
      name: "Sara",
      role: "Verified Customer",
      image: "https://i.pravatar.cc/150?img=16",
      message: "Packing safe thi aur item brand new nikla. Customer service bhi helpful thi. Highly recommended store!"
    }
  ];

  const [TestmonialIndex, setTestmonialIndex] = useState(0)
  const t = testimonials[TestmonialIndex]


  const handleTestominalPrev = () => {
    setTestmonialIndex((TestmonialIndex - 1 + testimonials.length) % testimonials.length);
  }

  const handleTestominalNext = () => {
    setTestmonialIndex((TestmonialIndex + 1) % testimonials.length);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTestmonialIndex(prev => {
        return (prev + 1) % testimonials.length;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [testimonials.length]);



  return (
    <div className='text-font'>
      <Header />


      {/* this is main slider */}
      <main className="relative" style={{ height: "630px" }}>

        <img className="w-full h-full object-cover" src={sliderbg} />


        <div className="textContent w-[70%] lg:w-[30%] flex flex-col gap-5 absolute top-[5%] lg:top-[20%] left-[15%] ">

          <div className="flex flex-col heading-font">
            <span className='text-4xl font-bold text-[#f7444e]'>
              Sale 20% Off
            </span>
            <span className='text-4xl font-bold'>
              On Everything
            </span>
          </div>

          <div className="content text-lg sm:text-xl font-light ">
            Explicabo esse amet tempora quibusdam laudantium, laborum eaque magnam fugiat hic? Esse dicta aliquid error repudiandae earum suscipit fugiat molestias, veniam, vel architecto veritatis delectus repellat modi impedit sequi.
          </div>

          <button className='bg-[#f7444e] rounded-sm cursor-pointer text-white border-0 w-50 p-3 font-bold'>
            Shop Now
          </button>

        </div>

      </main>


      {/* this is why section */}
      <section className="why-section w-[80%] mx-auto p-5 my-20 flex flex-col gap-15">

        <div className="title text-5xl md:text-6xl font-medium text-center heading-font">
          Why Shop With Us
        </div>

        <div className="cards w-full flex gap-4 flex-wrap justify-center items-center">

          <WhyCards name="Fast Delivery" disc="variations of passages of Lorem Ipsum available" icons="/icons/delivery.svg" />
          <WhyCards name="Free Shipping" disc="variations of passages of Lorem Ipsum available" icons="/icons/free.svg" />
          <WhyCards name="Best Quality" disc="variations of passages of Lorem Ipsum available" icons="/icons/quality.svg" />

        </div>

      </section>

      {/* this is arival section */}
      <section className="arival w-full my-20 bg-[#d4ced0] text-[#002c3e] overflow-hidden hidden lg:flex justify-center relative">
        <img
          src={cover2}
          alt=""
          className="img-fluid"
          style={{ maxHeight: '520px', width: 'auto' }}
        />

        <div className="textContent w-[25%] flex flex-col gap-5 absolute top-[20%] left-[50%]">

          <div className="text-5xl font-semibold heading-font">
            #New Arrivals
          </div>

          <div className="content text-xl font-light">
            Explicabo esse amet tempora quibusdam laudantium, laborum eaque magnam fugiat hic? Esse dicta aliquid error repudiandae earum suscipit fugiat molestias, veniam, vel architecto veritatis delectus repellat modi impedit sequi.
          </div>

          <button className='bg-[#f7444e] text-white border-0 w-50 p-3 font-bold rounded-sm cursor-pointer'>
            Shop Now
          </button>

        </div>

      </section>


      {/* this is product section */}
      <section className="products w-[80%] mx-auto flex flex-col gap-10 my-20">

        <div className="title flex items-center justify-center gap-2 text-4xl lg:text-5xl font-bold heading-font">
          <span>
            Our
          </span>
          <span className='text-[#f7444e]'>
            Products
          </span>
        </div>

        <div className="products w-[90%] lg:w-[80%] mx-auto overflow-hidden flex flex-wrap gap-2 justify-center">

          {productsList.slice(0, 15).map((item) => (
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


      {/* this is subscribe section */}

      <section className="subscribeSection w-full my-20 bg-[#d4ced0] overflow-hidden flex flex-col gap-5 items-center p-[10%]">

        <div className="title font-bold text-4xl lg:text-5xl text-[#002c3e] heading-font text-center">
          Subscribe To Get Discount Offers
        </div>


        <div className="disc text-lg text-white text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
        </div>

        <input className='w-[50%] rounded-full border p-3 ' type="email" placeholder='Enter Your Email' />

        <button className='bg-[#f7444e] w-fit border-0 rounded-sm p-3 text-white text-md font-medium cursor-pointer'>
          SUBSCRIBE
        </button>

      </section>


      {/* this is testmonial section */}
      <section className="testmonial w-[80%] mx-auto overflow-hidden flex flex-col gap-15 items-center my-20">

        <div className="title font-bold text-4xl lg:text-6xl text-center text-[#002c3e] heading-font">
          Customer's Testmonial
        </div>

        <div className="content flex flex-col gap-4">

          <div className="PersonInfo flex flex-col items-center gap-1 relative">

            <img className='rounded-full' src={t.image} alt="" />

            <div className="name font-medium fs-5">
              {t.name}
            </div>

            <div className="role font-light">
              {t.role}
            </div>

            <div className="buttons text-white absolute top-[50%] translate-y-[-50%] flex justify-around sm:justify-between w-100 px-3">

              <img className='rounded-full cursor-pointer' src="./icons/leftArrow.svg" alt="" onClick={handleTestominalPrev}/>
              
              <img className='rounded-full cursor-pointer' src="./icons/right.svg" alt="" onClick={handleTestominalPrev}/>


            </div>

          </div>

          <div className="message fw-light fst-italic text-center">
            {t.message}
          </div>

        </div>

      </section>


      <Footer />

    </div>
  )
}

export default Home
