"use client";
import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'

const BusinessAddress = ({ profileData, style }) => {
    const { formData, setFormData, handleChange, checkRequiredValidation, resetForm, errors } = useForm(profileData?.contactInfo);
    const [isEditing, setIsEditing] = useState(false);


    const handleUpdate = () => {
        console.log("update", formData)
    }

    const handleCancel = () => {
        setFormData(profileData?.contactInfo);
        setIsEditing(false);
    }
    return (
        <div className={`dashboard-box ${style.business_address}`}>
            <div className="headline d-flex">
                <h4>Business Address</h4>
                <a
                    role="button"
                    className="gray ico float-end edit_cardealer_business_info"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>
            {!isEditing && (
                <div className="content with-padding">
                    <div className="row">
                        <div className="col-sm" id="cardealerBusinessLoad">
                            <div className="row -mb-3">
                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Street</p>
                                        <p>{formData?.street}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Country</p>
                                        <p>{formData?.country}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">State</p>
                                        <p>{formData?.state}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">City</p>
                                        <p>{formData?.city}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">ZIP</p>
                                        <p>{formData?.zip}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Locality</p>
                                        <p>{formData?.locality}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isEditing && (
                <div className="content with-padding">
                    <div className="row">

                        <div className="col-sm" id="cardealerBusinessLoadForm">

                                <div className="row gx-3">
                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <input type="text" className="form-control" name="street" value={formData?.street} onChange={handleChange} />
                                            <label>Street</label>
                                            <span id="streetError" className="rerror"></span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <select name="country" className="form-select" value={formData?.country} onChange={handleChange}>
                                                <option value="">Select Country</option>
                                                <option value="IN">India</option>
                                                <option value="RW">Rwanda</option>
                                                <option value="CH">Switzerland</option>
                                                <option value="SY">Syria</option>
                                                <option value="ARE">UAE</option>
                                                <option value="US">USA</option>
                                            </select>
                                            <label>Country</label>
                                            <span id="countryError" className="rerror"></span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <select name="state" className="form-select" value={formData?.state} onChange={handleChange}>
                                                <option value="">Select State</option>
                                            </select>
                                            <label>State</label>
                                            <span id="stateError" className="rerror"></span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <input type="text" className="form-control" name="city" value={formData?.city} onChange={handleChange} />
                                            <label>City</label>
                                            <span id="cityError" className="rerror"></span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <input type="text" className="form-control" name="zip" value={formData?.zip} />
                                            <label>ZIP</label>
                                            <span id="zipError" className="rerror"></span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="form-floating mb-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Landmark"
                                                name="locality"
                                                autoComplete="off"
                                                value={formData?.locality}
                                                onChange={handleChange}
                                            />
                                            <label>
                                                Locality <span className="required">*</span>
                                            </label>
                                            <input type="hidden" name="lat" />
                                            <input type="hidden" name="lng" />
                                        </div>
                                    </div>
                                </div>

                                <button className="btn btn-primary me-2 cardealerBusinessUpdateBTN" onClick={handleUpdate}>
                                    Update
                                </button>
                                <a
                                    role="button"
                                    className="btn btn-secondary"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </a>
                        </div>
                    </div>
                </div>
            )}
        </div>

    )
}

export default BusinessAddress
