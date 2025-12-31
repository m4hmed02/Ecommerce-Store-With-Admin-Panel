import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <footer className="text-font">

            <div className='row bg-[#f8f8f8] w-full px-[10%] py-[5%] grid justify-center grid-cols-1  md:grid-cols-4 '>

                <div className="w-full logo p-3">
                    <span className="text-[#f7444e] text-3xl font-bold">e-</span>
                    <span className='text-3xl font-bold'>shop</span>
                </div>

                <div class="w-full p-3 d-flex flex-column gap-2">
                    <div className="title font-bold text-2xl">Menu</div>

                    <div className="links flex flex-col gap-2">
                        <Link to="/contact" className="text-black text-decoration-none font-medium">Contact</Link>
                        <Link to="/profile" className="text-black text-decoration-none font-medium">Your Profile</Link>
                        <Link to="/wishlist" className="text-black text-decoration-none font-medium">Wishlist</Link>
                        <Link to="/cart" className="text-black text-decoration-none font-medium">Cart</Link>


                    </div>
                </div>

                <div class="w-full p-3 d-flex flex-column gap-2">
                    <div className="title font-bold text-xl">Account</div>

                    <div className="links flex flex-col gap-2">
                        <Link to="/" className="text-black text-decoration-none">Checkout</Link>
                        <Link to="/" className="text-black text-decoration-none">Cart</Link>
                        <Link to="/" className="text-black text-decoration-none">Contact</Link>
                        <Link to="/" className="text-black text-decoration-none">Products</Link>
                    </div>
                </div>

                <div class="w-full p-3 flex flex-col gap-2">
                    <div className="title font-bold text-xl">News Letter</div>

                    <div className="links flex flex-col gap-3">
                        <div className="disc">
                            Subscribe by our newsletter and get update protidin.
                        </div>

                        <div className="input flex flex-wrap justify-center gap-1">

                            <input className="border p-2 w-[70%]" type="text" />

                            <button className="bg-[#f7444e] w-[30%] rounded-md text-white  p-2 border-0">Subscribe</button>
                        </div>

                    </div>
                </div>

            </div>

            <div className='row bg-[#002c3e] text-white w-full flex justify-center text-center p-3 text-md'>
                &copy; 2025 All Rights Reserved
            </div>
        </footer>
    )
}

export default Footer
