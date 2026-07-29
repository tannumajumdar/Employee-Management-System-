import React, { createContext, useState, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../Utils/LocalStorage';

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)

    
    useEffect(() => {
        setLocalStorage();
        const data = getLocalStorage();
        setUserData(data);
    }, [])

    console.log("User data in AuthProvider: ", userData);

    return (
        
        <AuthContext.Provider value={userData}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider     