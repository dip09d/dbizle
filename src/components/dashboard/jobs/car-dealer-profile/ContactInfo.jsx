"use client";
import useForm from '@/hoocks/useForm';
import React, { useState } from 'react'

const ContactInfo = ({ profileData, style }) => {
    const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.contactInfo);
    const [isEditing, setIsEditing] = useState(false);



    const handleUpdate = () => {
        console.log("update", formData)
    }

    const handleCancel = () => {
        setFormData(profileData?.contactInfo);
        setIsEditing(false);
    }
    return (
        <div className={`dashboard-box ${style.contact_info}`}>
            <div className="headline d-flex">
                <h4>Contact Information</h4>
                <a
                    role="button"
                    className="gray ico float-end edit_cardealer_contact_info"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>
            {!isEditing && (
                <div className="content with-padding">
                    <div className="row">
                        <div className="col-sm" id="cardealerContactLoad">
                            <div className="row -mb-3">
                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Contact Person Name</p>
                                        <p>{formData?.contact_person_name}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Designation</p>
                                        <p>{formData?.designation}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Phone Number</p>
                                        <p>{formData?.phone_no}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Alternative Phone number</p>
                                        <p>{formData?.alternate_phone}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Whatsapp Number</p>
                                        <p>{formData?.whatsapp_no}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Email</p>
                                        <p>{formData?.email}</p>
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
                        <div className="col-sm" id="cardealerContactLoadForm">
                            <input
                                type="hidden"
                                id="formtype"
                                name="formtype"
                                value={formData?.formtype}
                                onChange={handleChange}
                            />

                            <div className="row gx-3">
                                {/* Contact Person Name */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.contact_person_name ? "is-invalid" : ""}`}
                                            name="contact_person_name"
                                            value={formData?.contact_person_name || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Contact Person Name</label>
                                        {errors?.contact_person_name && (
                                            <div className="invalid-feedback">{errors.contact_person_name}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Designation */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.designation ? "is-invalid" : ""}`}
                                            name="designation"
                                            id="designation"
                                            value={formData?.designation || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Designation</label>
                                        {errors?.designation && (
                                            <div className="invalid-feedback">{errors.designation}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Phone Number */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.phone_no ? "is-invalid" : ""}`}
                                            name="phone_no"
                                            id="phone_no"
                                            value={formData?.phone_no || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Phone Number</label>
                                        {errors?.phone_no && (
                                            <div className="invalid-feedback">{errors.phone_no}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Alternate Phone */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.alternate_phone ? "is-invalid" : ""}`}
                                            name="alternate_phone"
                                            id="alternate_phone"
                                            value={formData?.alternate_phone || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Alternative Phone number</label>
                                        {errors?.alternate_phone && (
                                            <div className="invalid-feedback">{errors.alternate_phone}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.email ? "is-invalid" : ""}`}
                                            name="email"
                                            id="email"
                                            value={formData?.email || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Email</label>
                                        {errors?.email && (
                                            <div className="invalid-feedback">{errors.email}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Whatsapp Number */}
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.whatsapp_no ? "is-invalid" : ""}`}
                                            name="whatsapp_no"
                                            id="whatsapp_no"
                                            value={formData?.whatsapp_no || ""}
                                            onChange={handleChange}
                                        />
                                        <label>Whatsapp Number</label>
                                        {errors?.whatsapp_no && (
                                            <div className="invalid-feedback">{errors.whatsapp_no}</div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Buttons */}
                            <button
                                className="btn btn-primary me-2 cardealerContactUpdateBTN"
                                onClick={handleUpdate}
                            >
                                Update
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>

            )}
        </div>

    )
}

export default ContactInfo
