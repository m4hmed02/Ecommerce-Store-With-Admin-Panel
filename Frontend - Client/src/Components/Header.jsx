import { Link } from "react-router-dom"
import { useState } from "react"

const Header = () => {

    const [open, setopen] = useState(false)

    const handleClick = ()=>{
        setopen(!open)
    }

    return (
        <header className="text-font">

            <nav className="navbar w-full flex justify-evenly items-center p-5 relative">


                <div className="hamburger inline-block sm:hidden">
                    <img
                        src="/icons/hamburger.svg" alt=""
                        onClick={handleClick}
                    />
                </div>

                <div className={`smallScreenNavigations gap-1 items-center bg-white w-full absolute top-18 z-10 rounded-b-xl py-3 ${open? "flex" : "hidden"} flex-col  sm:hidden`}
                >

                    <Link to="/home" className="text-black text-decoration-none font-medium">Home</Link>
                    <Link to="/contact" className="text-black text-decoration-none font-medium">Contact</Link>
                    <Link to="/profile" className="text-black text-decoration-none font-medium">Your Profile</Link>
                    <Link to="/wishlist" className="text-black text-decoration-none font-medium">Wishlist</Link>
                    <Link to="/cart" className="text-black text-decoration-none font-medium">Cart</Link>
                    <Link to="/orders" className="text-black text-decoration-none font-medium">Orders</Link>

                </div>

                <div className="logo text-3xl font-bold">
                    <span className="text-[#f7444e]">e-</span>
                    <span>shop</span>
                </div>

                <div className="md:flex flex-row items-center gap-4 hidden">

                    <Link to="/home" className="text-black text-decoration-none font-medium">Home</Link>
                    <Link to="/contact" className="text-black text-decoration-none font-medium">Contact</Link>
                    <Link to="/profile" className="text-black text-decoration-none font-medium">Your Profile</Link>
                    <Link to="/wishlist" className="text-black text-decoration-none font-medium">Wishlist</Link>
                    <Link to="/cart" className="text-black text-decoration-none font-medium">Cart</Link>
                    <Link to="/orders" className="text-black text-decoration-none font-medium">Orders</Link>


                </div>

            </nav>
        </header>
    )
}

export default Header
