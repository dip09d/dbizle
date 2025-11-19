"use client"
import React from 'react'
import style from './settings.module.css'

const PasswordSettings = () => {
    return (
        <div className={`dashboard-box ${style.password}`}>
            {/* Headline */}
            <div className="headline d-flex">
                <h4>Password</h4>
                <a
                    href="#"
                    className="gray ripple-effect ico float-end edit_password"
                    data-tippy-placement="top"
                    title="Edit"
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>

            {/* Password Info */}
            <div
                className="content with-padding padding-bottom-15"
                id="passwordLoad"
            >
                <p>
                    <i className="icon-material-outline-check-circle text-success"></i>{" "}
                    Password has been set
                </p>
                <p className="small text-muted fst-italic">
                    Choose a strong, unique password that’s at least 6 characters long
                </p>
            </div>

            {/* Hidden Edit Form */}
            <div
                className="content with-padding padding-bottom-0"
                id="passwordLoadForm"
                style={{ display: "none" }}
            ></div>
        </div>
    )
}

export default PasswordSettings