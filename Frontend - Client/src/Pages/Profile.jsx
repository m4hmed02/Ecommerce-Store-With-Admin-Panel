import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/UserContext'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
    const navigate = useNavigate()
    const { user, setUser, loading } = useContext(UserContext)

    useEffect(() => {
        if (!loading && user === null) {
            navigate("/", { replace: true })
        }
    }, [loading, user])

    if (loading) return null
    if (!user) return null

    let logoutHandler = () => {
        setUser(null)
        localStorage.removeItem("user")
        navigate("/", { replace: true })
    }

    return (
        <>
            <Header />
            <div className="text-font flex flex-col items-center justify-center gap-6 w-full my-15">

                <div className="image">
                    <img src="./profile.svg" alt="" />
                </div>

                <div className="textContent sm:w-[25%] p-3 flex flex-col gap-2">

                    <div className="name">
                        <span className='font-medium'>User Name: </span>
                        <span> {user.userName}</span>
                    </div>

                    <div className="email">
                        <span className='font-medium'>User Email: </span>
                        <span>{user.userEmail}</span>
                    </div>
                    <div className="pass">
                        <span className='font-medium'>User Password: </span>
                        <span> {user.userPassowrd}</span>
                    </div>



                </div>

                <button onClick={logoutHandler} className="bg-[#f7444e] w-fit sm:w-[25%] rounded-sm cursor-pointer text-white p-3">
                    Logout
                </button>

            </div>

            <Footer />
        </>
    )
}

export default Profile
