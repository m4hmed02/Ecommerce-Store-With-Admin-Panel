import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="text-font">

            <nav className="navbar w-full flex justify-evenly items-center p-5">

                <div className="logo text-3xl font-semibold">
                    <span className="text-[#f7444e]">e-</span>
                    <span>shop-admin</span>
                </div>

                <div className="flex flex-row items-center gap-4">

                    <Link to="/" className="text-black text-decoration-none font-medium">Home</Link>
                    <Link to="/addProduct" className="text-black text-decoration-none font-medium">Add Product</Link>
                    <Link to="/orders" className="text-black text-decoration-none font-medium">Orders</Link>
                    <Link to="/messages" className="text-black text-decoration-none font-medium">Messages</Link>

                </div>

            </nav>
        </header>
    )
}

export default Header
