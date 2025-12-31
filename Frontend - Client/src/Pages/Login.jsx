import { Link } from "react-router-dom"
import { useRef, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";

const Login = () => {

    const navigate = useNavigate()
    const {setUser, setIsUserLoggedIn} = useContext(UserContext)

    let emailRef = useRef()
    let passRef = useRef()

    const handleLoginUser = async () => {



        if (!emailRef.current.value.includes('@gmail.com')) {
            toast.error('Email should contain @gmail.com!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored",
                transition: Bounce,
            });
        }
        else if (passRef.current.value.toString().length < 8) {
            toast.error('Password should be minmum 8 characters!', {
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

        else {


            try {
                const response = await fetch('http://localhost:3000/findUser', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        "userEmail": emailRef.current.value,
                        "userPassowrd": passRef.current.value
                    })

                });

                const res = await response.json();

                if (res.found) {
                    setUser(res.user)
                    setIsUserLoggedIn(res.found)
                    navigate("/home", { replace: true })
                } else {
                    toast.error('User Not Found!', {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "colored",
                        transition: Bounce,
                    });
                }

            } catch (e) {
                console.log("unable to find user ", e)
            }
        }
    }



    return (
        <div className="text-font flex flex-col items-center justify-center gap-6 w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">

            {/* Logo */}
            <div className="logo flex flex-col items-center gap-1">

                <div className="logo text-4xl sm:text-5xl font-bold">
                    <span className="text-[#f7444e]">e-</span>
                    <span>shop</span>
                </div>

                <div className="title text-[#f7444e] font-bold text-3xl heading-font">
                    Login !
                </div>
            </div>

            {/* Input Fields */}
            <div className="inputFields flex flex-col gap-2 w-[50%] sm:w-[30%] lg:w-1/4">

                <input
                    ref={emailRef}
                    className="p-5 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f7444e]"
                    type="email"
                    placeholder="Email"
                />

                <input
                    ref={passRef}
                    className="p-5 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f7444e]"
                    type="password"
                    placeholder="Password"
                />

                <div className="text-center text-sm">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-[#f7444e]">
                        Register now
                    </Link>
                </div>
            </div>

            {/* Login Button */}
            <button
                onClick={handleLoginUser}
                className="w-fit sm:w-1/4 p-5 bg-[#f7444e] text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
            >
                Login
            </button>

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
        </div>
    );
}

export default Login
