import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'

const BusinessDetails = ({ profileData, style }) => {
    const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.businessDetails);
    const [isEditing, setIsEditing] = useState(false);

    const handleUpdate = () => {
        const isValidated = checkRequiredValidation([]);
        if (!isValidated) return;

        console.log("update functon ran", formData);
    }

    const handleCancel = () => {
        setFormData(profileData?.businessDetails);
        setIsEditing(false);
    }

    return (
        <div className={`dashboard-box ${style.business_details}`}>
            <div className="headline d-flex">
                <h4>Business/Agency Details</h4>
                <a
                    role="button"
                    className="gray ico float-end edit_agency_info"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>
            {!isEditing && (
                <div className="content with-padding">
                    <div className="row">
                        <div className="col-sm" id="agencyLoad">
                            <div className="row -mb-3">
                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Brokerage/Agency Name</p>
                                        <p>{formData?.agencyName}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">License/Registration Number</p>
                                        <p>{formData?.licenseNumber}</p>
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
                                        <p className="small text-muted mb-1">Years of Experience</p>
                                        <p>{formData?.experience || 0}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Business Website URL</p>
                                        <p>{formData?.website_url}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">TAX Id</p>
                                        <p>{formData?.taxId}</p>
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <h4>Office Address</h4>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Street Address</p>
                                        <p>{formData?.office_street}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Country</p>
                                        <p>{formData?.office_country}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">State</p>
                                        <p>{formData?.office_state}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">City</p>
                                        <p>{formData?.office_city}</p>
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">ZIP</p>
                                        <p>{formData?.office_zip}</p>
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
                        <div className="col-sm">
                            <div className="row gx-3">

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.agencyName ? "is-invalid" : ""}`}
                                            name="agencyName"
                                            placeholder="Enter agency name"
                                            value={formData?.agencyName}
                                            onChange={handleChange}
                                        />
                                        <label>Brokerage/Agency Name</label>
                                        {errors?.agencyName && <div className="invalid-feedback">{errors.agencyName}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.licenseNumber ? "is-invalid" : ""}`}
                                            name="licenseNumber"
                                            value={formData?.licenseNumber}
                                            onChange={handleChange}
                                        />
                                        <label>License/Registration Number</label>
                                        {errors?.licenseNumber && <div className="invalid-feedback">{errors.licenseNumber}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.country ? "is-invalid" : ""}`}
                                            name="country"
                                            value={formData?.country}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Country</option>
                                            <option value="IN">India</option>
                                            <option value="RW">Rwanda</option>
                                            <option value="CH">Switzerland</option>
                                            <option value="SY">Syria</option>
                                            <option value="ARE">UAE</option>
                                            <option value="USA">USA</option>
                                        </select>
                                        <label>Country</label>
                                        {errors?.country && <div className="invalid-feedback">{errors.country}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.state ? "is-invalid" : ""}`}
                                            name="state"
                                            value={formData?.state}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select State</option>
                                            <option value="3">Abu Dhabi</option>
                                            <option value="6">Dubai</option>
                                            <option value="5">Al Ain</option>
                                            <option value="4">Ajman</option>
                                            <option value="7">Fujairah</option>
                                            <option value="8">Ras Al Khaimah</option>
                                            <option value="9">Sharjah</option>
                                            <option value="10">Umm Al Quwain</option>
                                        </select>
                                        <label>State</label>
                                        {errors?.state && <div className="invalid-feedback">{errors.state}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.city ? "is-invalid" : ""}`}
                                            name="city"
                                            value={formData?.city}
                                            onChange={handleChange}
                                        />
                                        <label>City</label>
                                        {errors?.city && <div className="invalid-feedback">{errors.city}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.experience ? "is-invalid" : ""}`}
                                            name="yrs_of_exp"
                                            value={formData?.experience}
                                            onChange={handleChange}
                                        />
                                        <label>Enter Yrs of Experience</label>
                                        {errors?.experience && <div className="invalid-feedback">{errors.experience}</div>}
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <h4 className="mb-3">Office Address</h4>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.office_street ? "is-invalid" : ""}`}
                                            name="office_street"
                                            value={formData?.office_street}
                                            onChange={handleChange}
                                        />
                                        <label>Street Address</label>
                                        {errors?.office_street && <div className="invalid-feedback">{errors.office_street}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.office_country ? "is-invalid" : ""}`}
                                            name="office_country"
                                            value={formData?.office_country}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Country</option>
                                            <option value="IN">India</option>
                                            <option value="RW">Rwanda</option>
                                            <option value="CH">Switzerland</option>
                                            <option value="SY">Syria</option>
                                            <option value="ARE">UAE</option>
                                            <option value="USA">USA</option>
                                        </select>
                                        <label>Country</label>
                                        {errors?.office_country && <div className="invalid-feedback">{errors.office_country}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className={`form-select ${errors?.office_state ? "is-invalid" : ""}`}
                                            name="office_state"
                                            value={formData?.office_state}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select State</option>
                                            <option value="3">Abu Dhabi</option>
                                            <option value="6">Dubai</option>
                                            <option value="5">Al Ain</option>
                                            <option value="4">Ajman</option>
                                            <option value="7">Fujairah</option>
                                            <option value="8">Ras Al Khaimah</option>
                                            <option value="9">Sharjah</option>
                                            <option value="10">Umm Al Quwain</option>
                                        </select>
                                        <label>State</label>
                                        {errors?.office_state && <div className="invalid-feedback">{errors.office_state}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.office_city ? "is-invalid" : ""}`}
                                            name="office_city"
                                            value={formData?.office_city}
                                            onChange={handleChange}
                                        />
                                        <label>City</label>
                                        {errors?.office_city && <div className="invalid-feedback">{errors.office_city}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.office_zip ? "is-invalid" : ""}`}
                                            name="office_zip"
                                            value={formData?.office_zip}
                                            onChange={handleChange}
                                        />
                                        <label>ZIP</label>
                                        {errors?.office_zip && <div className="invalid-feedback">{errors.office_zip}</div>}
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.website_url ? "is-invalid" : ""}`}
                                            name="website_url"
                                            value={formData?.website_url}
                                            onChange={handleChange}
                                        />
                                        <label>Business Website URL</label>
                                        {errors?.website_url && <div className="invalid-feedback">{errors.website_url}</div>}
                                    </div>
                                </div>

                                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className={`form-control ${errors?.ded_license_number ? "is-invalid" : ""}`}
                                            name="ded_license_number"
                                            value={formData?.ded_license_number}
                                            onChange={handleChange}
                                        />
                                        <label>TAX Id</label>
                                        {errors?.ded_license_number && (
                                            <div className="invalid-feedback">{errors.ded_license_number}</div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <button className="btn btn-primary me-2 agencyUpdateBTN" onClick={handleUpdate}>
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

export default BusinessDetails
