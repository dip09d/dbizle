"use client"
import React, { useState } from 'react'
import BasicInfo from '../jobs/job-seaker-profile/BasicInfo';
import style from '../jobs/job-seaker-profile/jobseaker.module.css'
import contactStyle from './settings.module.css'


const basicInfo = {
    avatar:
        "https://beta.dbizle.com/userupload/member_logo/0a5fdfbdf22f5715ff090bfad29f9ef0.png",
    name: "Asharam",
    dob: "1990-03-27",
    nationality: "RW",
    gender: "M",
};


const ContactInfo = () => {
    const [activeEdit, setActiveEdit] = useState('');
    const [profileData, setProfileData] = useState({
        basic: basicInfo
    })
    return (
        <>
            {/* Personal Information */}

            <BasicInfo profileData={profileData} style={style} />
            {/* Location Section */}
            <div className={`dashboard-box mt-4 ${contactStyle.location}`}>
                <div className="headline d-flex">
                    <h4>Location</h4>
                    <a
                        href="#"
                        className="gray ripple-effect ico float-end edit_location"
                        onClick={() =>
                            setActiveEdit(activeEdit === "location" ? null : "location")
                        }
                        title="Edit"
                    >
                        <i className="bi bi-pencil-fill"></i>
                    </a>
                </div>

                {/* View mode */}
                <div
                    className="content with-padding"
                    id="locationLoad"
                    style={{ display: activeEdit === "location" ? "none" : "block" }}
                >
                    <div className="row">
                        <div className="col-md-4">
                            <div className="submit-field">
                                <p className="small text-muted mb-1">Time Zone</p>
                                <p>+5:40 GMT</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="submit-field">
                                <p className="small text-muted mb-1">Address</p>
                                <p>
                                    Ab-52 11
                                    <br />
                                    Prafulla Kanan West
                                    <br />
                                    Kolkata, West Bengal 700101
                                    <br />
                                    Rwanda
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="submit-field">
                                <p className="small text-muted mb-1">Phone</p>
                                <p dir="ltr">+91 9876543210</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit form */}
                <div
                    className="content with-padding"
                    id="locationLoadForm"
                    style={{ display: activeEdit === "location" ? "block" : "none" }}
                >
                    <form
                        className="form-horizontal"
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Location updated!");
                            setActiveEdit(null);
                        }}
                    >
                        <div className="row gx-3">
                            <div className="col-sm-6">
                                <div className="form-floating mb-4">
                                    <input
                                        type="text"
                                        className="form-control"
                                        defaultValue="+5:40 GMT"
                                        name="timezone"
                                    />
                                    <label>Time Zone</label>
                                </div>
                            </div>

                            <div className="col-sm-6">
                                <div className="form-floating mb-4">
                                    <select className="form-select" name="country" defaultValue="RW">
                                        <option value="IN">India</option>
                                        <option value="RW">Rwanda</option>
                                        <option value="CH">Switzerland</option>
                                        <option value="SY">Syria</option>
                                        <option value="ARE">UAE</option>
                                        <option value="UNI">USA</option>
                                    </select>
                                    <label>Country</label>
                                </div>
                            </div>
                        </div>

                        <div className="form-floating mb-4">
                            <input
                                type="text"
                                className="form-control"
                                defaultValue="Ab-52 11"
                                name="address_1"
                            />
                            <label>Address line 1</label>
                        </div>

                        <div className="form-floating mb-4">
                            <input
                                type="text"
                                className="form-control"
                                defaultValue="Prafulla Kanan West"
                                name="address_2"
                            />
                            <label>Address line 2</label>
                        </div>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="form-floating mb-4">
                                    <input
                                        type="text"
                                        className="form-control"
                                        defaultValue="Kolkata"
                                        name="city"
                                    />
                                    <label>City</label>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="form-floating mb-4">
                                    <input
                                        type="text"
                                        className="form-control"
                                        defaultValue="West Bengal"
                                        name="state"
                                    />
                                    <label>State</label>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="form-floating mb-4">
                                    <input
                                        type="text"
                                        className="form-control"
                                        defaultValue="700101"
                                        name="pincode"
                                    />
                                    <label>Postal Code</label>
                                </div>
                            </div>
                        </div>

                        <div className="input-group mb-4" dir="ltr">
                            <input
                                type="text"
                                className="form-control brr-0"
                                style={{ maxWidth: "80px" }}
                                defaultValue="+91"
                                name="mobile_code"
                            />
                            <div className="form-floating">
                                <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="9876543210"
                                    name="mobile"
                                />
                                <label>Phone</label>
                            </div>
                        </div>

                        <div>
                            <button className="btn btn-primary me-2">Update</button>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setActiveEdit(null)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );

}


export default ContactInfo