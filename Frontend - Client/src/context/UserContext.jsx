import { createContext, useContext, useState, useEffect } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false)
    const [loading, setLoading] = useState(true);


    //will check on every refresh
    useEffect(() => {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsUserLoggedIn(true);
        }

        setLoading(false);
    }, []);

    // when use is updated this will triggered
    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
            setIsUserLoggedIn(true);
        } else {
            localStorage.removeItem("user");
            setIsUserLoggedIn(false);
        }
    }, [user]);


    return (
        <UserContext.Provider value={{
            user,
            setUser,
            isUserLoggedIn,
            setIsUserLoggedIn,
            loading

        }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider