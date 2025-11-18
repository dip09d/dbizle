"use client";

import React, { useContext, useEffect, useState, createContext } from "react";
import { callApi } from "@/utils/callApi";

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}


export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    // useEffect(() => {
    //     if(typeof window !== 'undefined' && !user) {
    //         if(!user) {
    //             getUserData();
    //         }
    //     }
    // }, [])



    // const getUserData = async () => {
    //     try {
    //         const res = await callApi({
    //             api: '/get_user_login',
    //             method: "GET",
    //             data: {
    //                 authToken: localStorage.getItem('authToken') || ''
    //             }
    //         })
    //         if(res && res?.status == 1) {
    //             setUser(res?.data);
    //         }
    //     } catch (error) {
    //         console.error(error?.message);
    //     }
    // }

    return (
        <AuthContext.Provider value={{user, setUser}}>
            {children}
        </AuthContext.Provider>
    )
}