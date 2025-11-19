import React, { useState } from 'react'
import Image from 'next/image'
import NumberEnqueryModal from '../modals/NumberEnqueryModal';
import useForm from '@/hoocks/useForm';
import { ads_noimage } from "@/constants";
import style from "./listCard.module.css"

const ListCard = ({ ad }) => {
    const { formData: numberData, setFormData: setNumberData } = useForm({});
    const [showNumber, setShowNumber] = useState(null);

    const handleViewNumber = (type, project_id) => {
        setNumberData(prev => {
            return {
                type: type,
                project_id: project_id,
                show_number_modal: true
            }
        })
    }

    const onNumberEnquerySuccess = (data) => {
        const newData = {
            type: data?.type,
            project_id: data?.project_id
        };
        if (data.type == "phone") {
            newData.phone = data?.contact || ""
        } else if (data.type == "whatsapp") {
            newData.whatsapp = data?.contact || ""
        }
        setShowNumber(newData);
    }

    const closeNumberMOdal = () => {
        setNumberData({});
    }

    const phoneNumber = showNumber?.project_id == ad?.project_id ? showNumber?.phone : "Phone";
    const whatsappNumber = showNumber?.project_id == ad?.project_id ? showNumber?.whatsapp : "Whatsapp";

    return (
        <>
            <article className={`${style.list_card} card card-ads ads-list-view border-0 shadow-sm task-listing1`}>
                <div className="row gx-0">
                    <div className="col-md-3 col-12">
                        <div className="card-image">
                            <span className="total-ad-pic">
                                <i className="bi bi-image-fill"></i>{ad?.total_image || 0}
                            </span>
                            <div id="carouselExampleIndicators" className="carousel slide">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <a href={`/item/${ad?.project_url}`}>
                                            <img
                                                className="card-img-top"
                                                src={ad?.project_image || ads_noimage}
                                                alt="Need freshers candidate for accounting finance.(also 6-12 mnth)"
                                                loading='lazy'
                                            />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md col-12">
                        <div className="card-body">
                            <h5 className="card-title">
                                <a
                                    href={`/item/${ad?.project_url}`}
                                    title="Need freshers candidate for accounting finance.(also 6-12 mnth)"
                                >
                                    {ad?.project_title}
                                </a>
                            </h5>

                            <p className="small">
                                Jobs <i className="icon-feather-chevron-right"></i> Accounting finance
                            </p>

                            <h5 className="text-primary">{ad?.price_currency}{ad?.price}</h5>

                            <ul className="ad-specs task-icons">
                                {ad?.highlight_fields_data?.map((f, i) => {
                                    return (
                                        <li key={i} >
                                            {f?.name}: <b>{f?.value}</b>
                                        </li>
                                    )
                                })}
                            </ul>

                            <ul className="ad-specs task-icons fs-6">
                                <li>
                                    <i className="bi bi-geo-alt"></i> {ad?.location_locality}{ad?.location_locality ? `, ${ad?.state_name || ""}` : ""}
                                </li>
                                <li>
                                    <i className="bi bi-clock"></i> {ad?.posted_ago}
                                </li>
                            </ul>

                            <div className="d-flex mt-2">
                                <div>
                                    <button className="btn btn-primary-light me-1" id="contact_phone_21568" onClick={() => handleViewNumber('phone', ad?.project_id)}>
                                        <i className="bi bi-telephone"></i>
                                        <span>{phoneNumber || "Phone"}</span>
                                    </button>
                                    <button className="btn btn-success-light" id="contact_whatsapp_21568" onClick={() => handleViewNumber('whatsapp', ad?.project_id)}>
                                        <i className="bi bi-whatsapp"></i>
                                        <span>{whatsappNumber || "Whatsapp"}</span>
                                    </button>
                                </div>
                                <div className="ms-auto">
                                    <Image
                                        alt="Logo"
                                        height="36"
                                        width="48"
                                        className="object-fit-contain"
                                        src={ad?.member_logo}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
            <NumberEnqueryModal show={numberData?.show_number_modal} handleClose={closeNumberMOdal} data={numberData} onNumberEnquerySuccess={onNumberEnquerySuccess} />
        </>

    )
}

export default ListCard
