"use client";
import useForm from '@/hoocks/useForm';
import React, { useState } from 'react'

const DealershipInfo = ({ profileData, style }) => {
    const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.dealershipInfo);
    const [isEditing, setIsEditing] = useState(false);


    const handleUpdate = () => {
        console.log("form data", formData)
    }

    const handleCancel = () => {
        setFormData(profileData?.dealershipInfo);
        setIsEditing(false);
    }
    return (
        <div className={`dashboard-box ${style.dealership_info}`}>
            <div className="headline d-flex">
                <h4>Car Dealership Information</h4>
                <a
                    role="button"
                    className="gray ico float-end edit_cardealer_info"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>
            {!isEditing && (
                <div className="content with-padding">
                    <div className="row">
                        <div className="col-sm" id="cardealerLoad">
                            <div className="row -mb-3">
                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Dealership name</p>
                                        <p>{formData?.formtype}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Business Registration number</p>
                                        <p>{formData?.dealership_name}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">TaxID Number</p>
                                        <p>{formData?.registration_number}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Business type</p>
                                        <p>{formData?.business_type}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Year Established</p>
                                        <p>{formData?.year_established}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Number of Cars in Inventory</p>
                                        <p>{formData?.number_of_cars_inventory}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Dealership license number</p>
                                        <p>{formData?.dealership_license_number}</p>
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
                        <div className="col-sm" id="cardealerLoadForm">
                            <input type="hidden" value="cardealer_details" id="formtype" name="formtype" />

                            <div className="row gx-3">
                                {/* Dealership Name */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.dealership_name ? "is-invalid" : ""}`}
                                            name="dealership_name"
                                            value={formData?.dealership_name || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Dealership name</label>
                                        {errors?.dealership_name && (
                                            <div className="invalid-feedback">{errors.dealership_name}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Business Registration Number */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.registration_number ? "is-invalid" : ""}`}
                                            name="registration_number"
                                            id="registration_number"
                                            value={formData?.registration_number || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Business Registration number</label>
                                        {errors?.registration_number && (
                                            <div className="invalid-feedback">{errors.registration_number}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Tax ID Number */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.tax_id_number ? "is-invalid" : ""}`}
                                            name="tax_id_number"
                                            id="tax_id_number"
                                            value={formData?.tax_id_number || ""}
                                            onChange={handleChange}
                                        />
                                        <label>TaxID Number</label>
                                        {errors?.tax_id_number && (
                                            <div className="invalid-feedback">{errors.tax_id_number}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Business Type */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.business_type ? "is-invalid" : ""}`}
                                            name="business_type"
                                            value={formData?.business_type || ""}
                                            onChange={handleChange}
                                        >
                                            <option value="">-Select-</option>
                                            <option value="Sole Proprietorship">Sole Proprietorship</option>
                                            <option value="Partnership">Partnership</option>
                                            <option value="Private Limited">Private Limited</option>
                                        </select>
                                        <label>Business type</label>
                                        {errors?.business_type && (
                                            <div className="invalid-feedback">{errors.business_type}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Year Established */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.year_established ? "is-invalid" : ""}`}
                                            name="year_established"
                                            value={formData?.year_established || ""}
                                            onChange={handleChange}
                                        >
                                            <option value="">-Select-</option>
                                            {Array.from({ length: 36 }, (_, i) => {
                                                const year = 1990 + i;
                                                return (
                                                    <option key={year} value={year}>
                                                        {year}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                        <label>Year Established</label>
                                        {errors?.year_established && (
                                            <div className="invalid-feedback">{errors.year_established}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Number of Cars */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.number_of_cars_inventory ? "is-invalid" : ""}`}
                                            name="number_of_cars_inventory"
                                            id="number_of_cars_inventory"
                                            value={formData?.number_of_cars_inventory || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Number of Cars in Inventory</label>
                                        {errors?.number_of_cars_inventory && (
                                            <div className="invalid-feedback">{errors.number_of_cars_inventory}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Dealership License Number */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.dealership_license_number ? "is-invalid" : ""}`}
                                            name="dealership_license_number"
                                            id="dealership_license_number"
                                            value={formData?.dealership_license_number || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Dealership license number</label>
                                        {errors?.dealership_license_number && (
                                            <div className="invalid-feedback">{errors.dealership_license_number}</div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Buttons */}
                            <button className="btn btn-primary me-2 cardealerUpdateBTN" onClick={handleUpdate}>
                                Update
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>


            )}
        </div>

    )
}

export default DealershipInfo
