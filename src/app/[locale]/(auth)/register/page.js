import LoginLayout from '@/components/layouts/LoginLayout'
import RegisterForm from '@/components/auth/RegisterForm'
import React from 'react'
import { cookies } from 'next/headers'

const page = async () => {
    const cookieStore = await cookies();
    return (
        <LoginLayout cookieStore={cookieStore}>
            <section className='section minH'>
            <div className='container'>
                <div className='row justify-content-center'>
                    <aside className='col-xxl-4 col-xl-5 col-lg-6 col-md-6 col-sm-10'>
                        <div className='card border-0 shadow-sm general-form'>
                            <div className="card-body p-lg-4">
                                {/* <RegisterF */}
                                <RegisterForm />

                                <div className="d-grid mb-3">
                                    <a
                                        href="#"
                                        className="btn btn-lg text-start btn-outline-light border text-secondary fb_login_btn"
                                    >
                                        <i className="bi bi-facebook text-blue fs-3 me-1"></i> Continue with
                                        Facebook
                                    </a>
                                </div>

                                <div className="d-grid mb-3">
                                    <a
                                        href="#"
                                        className="btn btn-lg text-start btn-outline-light border text-secondary google_login_btn"
                                    >
                                        <img
                                            src="https://beta.dbizle.com/themes/default/assets/images/google-24.png"
                                            alt="Google"
                                            height="24"
                                            width="24"
                                            className="me-1"
                                        />{" "}
                                        Continue with Google
                                    </a>
                                </div>

                                <p className="text-muted small text-center">
                                    Don't have an account?{" "}
                                    <a href="#" id="signup">
                                        Register Now
                                    </a>
                                </p>
                            </div>

                        </div>
                    </aside>
                </div>
            </div>
        </section>
        </LoginLayout>
    )
}

export default page
