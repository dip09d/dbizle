"use client";
import React, { useState } from "react";
import style from './enquiry.module.css'
const EnquiryList = () => {
    const [enquiries, setEnquiries] = useState([
        {
            id: 1,
            title: "Modern Retail Space is Available in the Prime Mall Location",
            name: "Soumyadip Das",
            phone: "7890654321",
            enquiryFor: "Phone Number",
            date: "13 Nov, 2025",
            status: "Contacted",
        },
        {
            id: 2,
            title: "2BHK Apartment in Dubai Marina for Immediate Rent",
            name: "Amit Verma",
            phone: "9876543210",
            enquiryFor: "Email Address",
            date: "11 Nov, 2025",
            status: "Pending",
        },
        {
            id: 3,
            title: "Office Space Near Downtown Business Bay",
            name: "Priya Sharma",
            phone: "9123456780",
            enquiryFor: "Contact Form",
            date: "10 Nov, 2025",
            status: "Rejected",
        },
        {
            id: 4,
            title: "Warehouse for Lease in Industrial Zone",
            name: "Ravi Patel",
            phone: "9988776655",
            enquiryFor: "WhatsApp",
            date: "09 Nov, 2025",
            status: "Contacted",
        },
        {
            id: 5,
            title: "Luxury Villa Available for Family Stay in Jumeirah",
            name: "Neha Kapoor",
            phone: "9001122334",
            enquiryFor: "Property Visit",
            date: "08 Nov, 2025",
            status: "Pending",
        },
    ]);

    const change_status = (newStatus, id) => {
        setEnquiries((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, status: newStatus } : item
            )
        );
    };

    const getButtonClass = (status) => {
        switch (status) {
            case "Pending":
                return "btn btn-sm btn-warning dropdown-toggle";
            case "Contacted":
                return "btn btn-sm btn-success dropdown-toggle";
            case "Rejected":
                return "btn btn-sm btn-danger dropdown-toggle";
            default:
                return "btn btn-sm btn-secondary dropdown-toggle";
        }
    };

    return (
        <div className={`dashboard-box ${style.enquiry}`}>
            {/* Headline */}
            <div className="headline">
                <h4>
                    Enquiry List <a href="https://beta.dbizle.com/item/"></a>
                </h4>
            </div>

            <div className="content">
                <ul className="dashboard-box-list">
                    {enquiries.map((enq) => (
                        <li key={enq.id}>
                            {/* Job Listing */}
                            <div className="job-listing">
                                <div className="job-listing-details">
                                    {/* Details */}
                                    <div className="job-listing-description">
                                        <h5 className="job-listing-title">{enq.title}</h5>
                                        <div className="job-listing-footer">
                                            <ul className="inline-list mb-2">
                                                <li>
                                                    <i className="bi-person text-primary"></i>{" "}
                                                    {enq.name}
                                                </li>
                                                <li>
                                                    <i className="bi-telephone text-primary"></i>{" "}
                                                    {enq.phone}
                                                </li>
                                                <li>
                                                    <i className="bi bi-info-circle text-primary"></i>{" "}
                                                    Enquiry For {enq.enquiryFor}
                                                </li>
                                                <li>
                                                    <i className="bi bi-calendar text-primary"></i>{" "}
                                                    {enq.date}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex-shrink-0 text-md-end mt-2 mt-md-0">
                                        <div className="dropdown">
                                            <button
                                                className={getButtonClass(enq.status)}
                                                type="button"
                                                data-bs-toggle="dropdown"
                                            >
                                                {enq.status}
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end">
                                                <li>
                                                    <a
                                                        className="dropdown-item small"
                                                        href="#"
                                                        onClick={() => change_status("Pending", enq.id)}
                                                    >
                                                        Pending
                                                    </a>
                                                </li>
                                                <li>
                                                    <a
                                                        className="dropdown-item small"
                                                        href="#"
                                                        onClick={() => change_status("Contacted", enq.id)}
                                                    >
                                                        Contacted
                                                    </a>
                                                </li>
                                                <li>
                                                    <a
                                                        className="dropdown-item small"
                                                        href="#"
                                                        onClick={() => change_status("Rejected", enq.id)}
                                                    >
                                                        Reject
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default EnquiryList;
