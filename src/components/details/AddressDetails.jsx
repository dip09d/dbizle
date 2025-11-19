"use client"
import React from 'react'
import Link from 'next/link';
import Image from "next/image";
import { useState } from "react";
import { formatDate } from '@/utils/dateFormated';
import CustomModal from '../popup/CustomModal';
import { callApi } from '@/utils/callApi';
import Swal from 'sweetalert2';

const AddressDetails = ({ data, style })=>{
   const [showModal, setShowModal] = useState(false);
   const [enquiryFor, setEnquiryFor] = useState("");
   const [fullname, setFullname] = useState("");
   const [phone, setPhone] = useState("");
   const [contactMessage, setContactMessage] = useState("");
   const [errors, setErrors] = useState({});
   const [phoneView, setPhoneView] = useState(false);
   const [whatsappView, setWhatsappView] = useState(false);
   const [contactPhone, setContactPhone] = useState(false);
   const [contactWhatsapp, setContactWhatsapp] = useState(false);
   const [emailSendModal, setEmailSendModal] = useState(false);

   const handleOpenModal = (type) => {
        setEnquiryFor(type);
        setShowModal(true);
   };

   const handleSendEmail = () => {
        setEmailSendModal(true);
   }

   const handleMessageSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!contactMessage.trim()) newErrors.contactMessage = "Message is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const res = await callApi({
                method: "POST",
                api: "/contact_form_check",
                data: {
                    Okey: data?.projectData?.project?.project_id,
                    form_type: "contact",
                    contact_message : contactMessage,
                    fullname
                },
           });

            if (res?.status) {
                setContactMessage("");
                setEmailSendModal(false);
                Swal.fire({
                    title: "Success",
                    text: "Message sent successfully!",
                    icon: "success",
                    confirmButtonText: "Ok",
                }).then((result) => {
                    if (result.isConfirmed) {
                    }
                });
            } else {
                setEmailSendModal(false);
                Swal.fire({
                    title: "Failed",
                    text: "Failed to send message!",
                    icon: "error",
                    confirmButtonText: "Ok",
                }).then((result) => {
                    if (result.isConfirmed) {
                    }
                });
            }
        } catch (err) {
            setEmailSendModal(false);
            Swal.fire({
                title: "Failed",
                text: "Error submitting form:", err,
                icon: "error",
                confirmButtonText: "Ok",
            }).then((result) => {
                if (result.isConfirmed) {
                }
            });
        }

   }

   const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!fullname.trim()) newErrors.fullname = "Name is required";
        if (!phone.trim()) newErrors.phone = "Phone is required";
        //if (!contactMessage.trim()) newErrors.contactMessage = "Message is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const res = await callApi({
                method: "POST",
                api: "/contact_form_check",
                data: {
                    project_id: data?.projectData?.project?.project_id,
                    enquiry_for: enquiryFor,
                    form_type: "enquiry",
                    fullname,
                    phone
                },
        });

        if (!res?.status) {
            setFullname("");
            setPhone("");
            setShowModal(false);
        } else {
            setShowModal(false);
            if(res.enquiry_for == 'P')
            {
                setPhoneView(true);
                setContactPhone(res.contact);
            }else if(res.enquiry_for == 'W')
            {
                setWhatsappView(true);
                setContactWhatsapp(res.contact);
            }
            
        }
        } catch (err) {
            console.error("Error submitting form:", err);
            alert("An error occurred while submitting.");
        }
   };

   return (
    <>
        <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
                <div className="d-flex mb-3">
                    <Image
                        src={data?.projectData?.project_owner?.member_pic}
                        alt="Avatar"
                        height={64}
                        width={64}
                        className="rounded"
                    />
                    <div className="flex-grow-1 ps-2">
                        <h5 className="mb-1">
                            {data?.projectData?.project_owner?.member_name}{" "}
                            <Link
                                href="https://beta.dbizle.com/profile-details?member=6a13382a520e0420014027350a0b3eb4&cat=owner"
                                target="_blank"
                            >
                                <i className="ri-eye-line"></i>
                            </Link>
                        </h5>
                        <p className="mb-0 small text-muted">Owner</p>
                        <p className="mb-0 small text-muted">{formatDate(data?.projectData?.project_owner?.member_register_date,'long')}</p>
                        <p className="small">
                            <Link href="/ads-list">View all ads</Link>
                        </p>
                    </div>
                </div>

                <div className="d-grid columns-2 gap-2">
                    {data?.projectData?.project_contact?.contact_phone ? 
                        <button
                            className="btn btn-primary-light" 
                            id="contact_phone1"
                            onClick={() => handleOpenModal("P")}
                        >
                        <i className="bi bi-phone"></i> <span id="view_phone">{ phoneView ? contactPhone : 'Phone' }</span>
                        </button>
                        : ''
                    }

                    {data?.projectData?.project_contact?.contact_whatsapp ? 
                        <button
                            className="btn btn-success-light"
                            onClick={() => handleOpenModal("W")}
                        >
                        <i className="bi bi-whatsapp"></i> <span id="view_whatsapp">{ whatsappView ? contactWhatsapp : 'Whatsapp' }</span>
                        </button>
                        : ''
                    }

                </div>
                
                {!data?.is_owner ?
                    <div className="d-grid mt-2">
                        <button
                            className="btn btn-blue-light"
                        >
                        <i className="bi bi-envelope"></i> <span id="send_email" onClick={() => handleSendEmail()}>Email</span>
                        </button>
                    </div>
                    : ''
                }

            </div>
        </div>

        <CustomModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            size='lg'
            header={
                <>
                    <h4 className="modal-title">
                        Submit your details to view enquiry type number
                    </h4>
                </>
            }
            body={
                <>
                    <div className="row">
                        <div className="col">
                            <form action="" method="post" accept-charset="utf-8" id="contact_message" className="form-horizontal" role="form" name="contact_message" onSubmit={handleSubmit} >  
                                <input type="hidden" name="project_id" value={data?.projectData?.project?.project_id} />
                                <input type="hidden" name="enquiry_for" value={enquiryFor} />
                                <input type="hidden" name="form_type" value="enquiry" />
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="submit-field">
                                            <h5>Name</h5>
                                            <input
                                            type="text" 
                                            className="form-control input-text with-border" 
                                            name="fullname" 
                                            id="fullname" 
                                            value={fullname}
                                            onChange={(e) => setFullname(e.target.value)} 
                                            />
                                            {errors.fullname && (
                                                <span id="fullnameError" className="rerror">
                                                    {errors.fullname}
                                                </span>
                                            )}
                                            
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="submit-field">
                                            <h5>Phone</h5>
                                            <input
                                            type="number" 
                                            className="form-control input-text with-border" 
                                            name="phone" 
                                            id="phone" 
                                            value={phone} 
                                            onChange={(e) => setPhone(e.target.value)}
                                            />
                                            {errors.phone && (
                                                <span id="phoneError" className="rerror">
                                                    {errors.phone}
                                                </span>
                                            )}
                                           
                                        </div>
                                    </div>
                                </div>
                                <button type="button" className="btn btn-dark" data-bs-dismiss="modal">Cancel</button>
                                <button type="submit" className="btn btn-primary">Send</button>
                            </form>
                        </div>
                    </div>
                    
                </>
            }
        />

        <CustomModal
            isOpen={emailSendModal}
            onClose={() => setEmailSendModal(false)}
            size='lg'
            header={
                <>
                    <h4 className="modal-title">
                        Send your message
                    </h4>
                </>
            }
            body={
                <>
                    <div className="row">
                        <div className="col">
                            <form
                            action=""
                            method="post"
                            acceptCharset="utf-8"
                            className="form-horizontal"
                            role="form"
                            name="send_message"
                            onSubmit={handleMessageSubmit}
                            >
                            <input
                                type="hidden"
                                name="Okey"
                                value={data?.projectData?.project?.project_id || ""}
                            />
                            <input type="hidden" name="fullname" value="" />
                            <input type="hidden" name="form_type" value="contact" />

                                <div className="row">
                                    <div className="col-12">
                                        <div className="submit-field">
                                            <h5>Message</h5>
                                            <textarea
                                            className="form-control input-text with-border"
                                            name="contact_message"
                                            id="message"
                                            onChange={(e) => setContactMessage(e.target.value)}
                                            rows="4"
                                            placeholder="Write your message here..."
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>

                                <button type="button" className="btn btn-dark" data-bs-dismiss="modal">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                    
                </>
            }
        />
    </>

   );
}

export default AddressDetails;