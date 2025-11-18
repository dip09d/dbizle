import React from 'react'
import Header from '../header/Header'
import LoginFooter from '../footer/LoginFooter'

const LoginLayout = ({ children, cookieStore={} }) => {
    return (
        <>
        <Header isLoginLayout={true} cookieStore={cookieStore} />
        {children}
        {/* <LoginFooter /> */}
        </>
    )
}

export default LoginLayout
