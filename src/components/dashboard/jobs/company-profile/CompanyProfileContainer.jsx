"use client";
import useForm from '@/hoocks/useForm';
import React, { useState } from 'react'
import style from './company.module.css'

const CompanyProfileContainer = () => {
    const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm({
        formtype: "company_details",
        company_name: "Originatesoft",
        company_trade_license: "1234567890",
        company_contact_name: "Asharam Pakhira",
        company_phone: "6023568923",
        industry_id: "165",
        company_size: "11-50",
        company_address: "AB-52, Kestopur, Kolkata, West Bengal",
        company_website: "http://localhost/dubizzle-demoscript",
        company_reg_date: "",
        company_description: "Software development company",
    });
    const [isEditing, setIsEditing] = useState(false);
    return (
        <div className={`dashboard-box ${style.company_profile}`}>
            <div className="headline d-flex">
                <h4>Company Details</h4>
                <a
                    role="button"
                    className="gray ico float-end edit_company_info"
                    title="Edit"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <i className="bi bi-pencil-fill"></i>
                </a>
            </div>

            <div className="content with-padding">
                <div className="row">
                    <div className="col-sm-auto">
                        <div className="avatar-wrapper" id="crop-avatar-dashboard">
                            <input type="hidden" name="logo" id="logo" className="replceLogoVal" />
                            <img
                                src="https://beta.dbizle.com/userupload/company-logo/234d8133d2c09ec636aad28a3d7551b6.png"
                                alt="Company Logo"
                            />
                            <a
                                href="#"
                                className="edit_logo_btn btn btn-light btn-circle text-primary"
                                data-popup="logo"
                                data-tippy-placement="top"
                                aria-label="Change avatar"
                                title="Change avatar"
                            >
                                <i className="bi bi-pencil-fill"></i>
                            </a>
                        </div>
                    </div>
                    {!isEditing && (
                        <div className="col-sm" id="companyLoad">
                            <div className="row -mb-3">
                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Company Name</p>
                                        <p>Originatesoft</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Contact Name</p>
                                        <p>Asharam Pakhira</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Industry</p>
                                        <p>Accounting finance</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Phone Number</p>
                                        <p>6023568923</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Company Size</p>
                                        <p>11-50</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Address</p>
                                        <p>AB-52, Kestopur, Kolkata, West Bengal</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Company Website</p>
                                        <p>http://localhost/dubizzle-demoscript</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Company Registration Date</p>
                                        <p>6th Nov 2019</p>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="submit-field">
                                        <p className="small text-muted mb-1">Description</p>
                                        <p>Software development company</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {isEditing && (
                        <div className="col-sm" id="companyLoadForm">

                            <div className="row gx-3">
                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="company_name"
                                            id="company_name"
                                            placeholder="Enter company name"
                                            value={formData?.company_name}
                                            onChange={handleChange}
                                        />
                                        <label>Company Name</label>
                                        <span id="company_nameError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="1234567890"
                                            name="company_trade_license"
                                            id="company_trade_license"
                                            placeholder="Enter trade license"
                                            value={formData?.company_trade_license}
                                            onChange={handleChange}
                                        />
                                        <label>Trade License</label>
                                        <span id="company_trade_licenseError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="Asharam Pakhira"
                                            name="company_contact_name"
                                            id="company_contact_name"
                                            placeholder="Enter contact name"
                                            value={formData?.company_contact_name}
                                            onChange={handleChange}
                                        />
                                        <label>Contact Name</label>
                                        <span id="company_contact_nameError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="company_phone"
                                            id="company_phone"
                                            placeholder="Enter phone"
                                            value={formData?.company_phone}
                                            onChange={handleChange}
                                        />
                                        <label>Phone Number</label>
                                        <span id="company_phoneError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className="form-select"
                                            name="industry_id"
                                            id="industry_id"
                                            defaultValue="165"
                                            value={formData?.industry_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">-Select-</option>
                                            <option value="165">Accounting finance</option>
                                            <option value="166">Enginerring</option>
                                            <option value="167">Sales Business/ Development</option>
                                            <option value="168">Secretarial front office</option>
                                        </select>
                                        <label>Industry</label>
                                        <span id="industry_idError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <select
                                            className="form-select"
                                            name="company_size"
                                            id="company_size"
                                            defaultValue="11-50"
                                            value={formData?.company_size}
                                            onChange={handleChange}
                                        >
                                            <option value="">-Select-</option>
                                            <option value="Unknown">Unknown</option>
                                            <option value="1-10">1-10</option>
                                            <option value="11-50">11-50</option>
                                            <option value="51-200">51-200</option>
                                            <option value="201-500">201-500</option>
                                            <option value="501-1000">501-1000</option>
                                            <option value="1001-5000">1001-5000</option>
                                            <option value="5001-10000">5001-10000</option>
                                            <option value="10000+">10000+</option>
                                        </select>
                                        <label>Company Size</label>
                                        <span id="company_sizeError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="AB-52, Kestopur, Kolkata, West Bengal"
                                            name="company_address"
                                            id="company_address"
                                            placeholder="Enter address"
                                            value={formData?.company_address}
                                            onChange={handleChange}
                                        />
                                        <label>Address</label>
                                        <span id="company_addressError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="http://localhost/dubizzle-demoscript"
                                            name="company_website"
                                            id="company_website"
                                            placeholder="Enter website"
                                            value={formData?.company_website}
                                            onChange={handleChange}
                                        />
                                        <label>Company Website</label>
                                        <span id="company_websiteError" className="rerror"></span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-floating mb-4">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="company_reg_date"
                                            id="company_reg_date"
                                            placeholder="Enter registration date"
                                            value={formData?.company_reg_date}
                                            onChange={handleChange}
                                        />
                                        <label>Company Registration Date</label>
                                        <span id="company_reg_dateError" className="rerror"></span>
                                    </div>
                                </div>
                            </div>

                            <div className="form-floating mb-4">
                                <textarea
                                    className="form-control"
                                    name="company_description"
                                    id="company_description"
                                    placeholder="Enter description"
                                    defaultValue="Software development company"
                                    value={formData?.company_description}
                                            onChange={handleChange}
                                />
                                <label>Description</label>
                                <span id="company_descriptionError" className="rerror"></span>
                            </div>

                            <button className="btn btn-primary me-2 companyUpdateBTN">Update</button>
                            <a href="#" className="btn btn-secondary" id="cancel_company_info">
                                Cancel
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>

    )
}

export default CompanyProfileContainer
