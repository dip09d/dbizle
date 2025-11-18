"use client";
import RegisterSuccessModal from '@/components/auth/RegisterSuccessModal';
import LoginLayout from '@/components/layouts/LoginLayout'
import React, { useEffect, useState } from 'react'

const page = () => {
    const [showModal, setShowModal] = useState(false);


    useEffect(() => {
        setShowModal(true);
    }, [])
    return (
        <>
        {/* // <LoginLayout cookieStore={null}> */}
            <section style={{ backgroundColor: '#2c3e50', minHeight: '500px' }} >
            <RegisterSuccessModal 
                show={showModal}
                handleClose={() => setShowModal(false)}
                title="Registration Successfull"
                message='Thank you for signup. Please check your inbox to verify your email.'
            />
            </section>
        {/* </LoginLayout> */}
        </>
    )
}

export default page
