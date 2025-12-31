import { Link, useNavigate } from "react-router-dom"
import { useRef, useContext, useEffect } from "react"
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { UserContext } from "../context/UserContext"

const Register = () => {

    const navigate = useNavigate()
    let nameRef = useRef()
    let emailRef = useRef()
    let passRef = useRef()

    const {user, loading} = useContext(UserContext)


    useEffect(() => {
        if (!loading && user === null) {
            navigate("/", { replace: true })
        }
    }, [loading, user])

    const handleRegisterUser = async () => {

        if (!emailRef.current.value.includes('@gmail.com')) {
            toast.error('Email should contain @gmail.com!', { theme: "colored", transition: Bounce });
        }
        else if (passRef.current.value.length < 8) {
            toast.error('Password should be minimum 8 characters!', { theme: "colored", transition: Bounce });
        }
        else {
            await fetch('http://localhost:3000/registerUser', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userName: nameRef.current.value,
                    userEmail: emailRef.current.value,
                    userPassowrd: passRef.current.value
                })
            })

            toast.success('User Registered Successfully!', { theme: "colored", transition: Bounce });
        }
    }

    return (
        <div className="text-font flex flex-col items-center justify-center gap-6 w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">

            {/* Logo */}
            <div className="logo flex flex-col items-center gap-1">
                <div className="text-4xl sm:text-5xl font-bold">
                    <span className="text-[#f7444e]">e-</span>
                    <span>shop</span>
                </div>

                <div className="text-[#f7444e] font-bold text-3xl heading-font">
                    Register !
                </div>
            </div>

            {/* Inputs */}
            <div className="flex flex-col gap-2 w-[50%] sm:w-[30%] lg:w-1/4">

                <input
                    ref={nameRef}
                    className="p-5 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f7444e]"
                    type="text"
                    placeholder="Full Name"
                />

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
                    Already have an account?{" "}
                    <Link to="/" className="text-[#f7444e]">
                        Login
                    </Link>
                </div>
            </div>

            {/* Button */}
            <button
                onClick={handleRegisterUser}
                className="w-fit sm:w-1/4 p-5 bg-[#f7444e] text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
            >
                Register
            </button>

            <ToastContainer theme="colored" transition={Bounce} />
        </div>
    )
}

export default Register
