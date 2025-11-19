"use client"
import React, { useEffect } from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { useState } from "react";
import { usePathname, useRouter } from 'next/navigation';
import { formatDate } from '@/utils/dateFormated';
import Description from './Description';
import { callApi } from '@/utils/callApi';
import CustomModal from '../popup/CustomModal';
import Swal from 'sweetalert2';
import Script from "next/script";

const MainDetails = ({ data, authToken }) => {
    const router = useRouter();
    const components = data?.projectData?.project_component_data || [];
    const detailItems = components.filter(item => item.visible_in_detail === "1");
    const overviewItems = components.filter(item => item.visible_in_detail === "0");
    const is_favorite = data?.is_favorite;
    const [loading, setLoading] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const pathname = usePathname();
    const fullUrl = `${process.env.NEXT_PUBLIC_SITE_URL}${pathname}`;

    const [isFavourite, setIsFavourite] = useState(is_favorite);
    const projectId = data?.projectData?.project?.project_id;

    const [showShareModal, setShowShareModal] = useState(false);
    const [showJobModal, setShowJobModal] = useState(false);
    const [jobApplied, setJobApplied] = useState(data?.is_applied);
    const product_title = data?.projectData?.project?.project_title;


    useEffect(() => {
        if (typeof window != 'undefined') {
            const handleScroll = () => {
                setIsSticky(window.scrollY > 0);
            };

            window.addEventListener("scroll", handleScroll);

            return () => window.removeEventListener("scroll", handleScroll);
        }
    }, []);

    const handleApplyJob = () => {
        if (authToken != '') {
            setShowJobModal(true);
        } else {
            Swal.fire({
                title: "Login Error",
                text: "You are not Logged In. Please login first.",
                icon: "question",
                showCancelButton: true,
                confirmButtonText: "Login",
            }).then((result) => {
                if (result.isConfirmed) {
                    router.push("/login");
                }
            });
        }

    }

    const handleFavouriteClick = async () => {
        if (authToken) {
            setShowJobModal(true);
        } else {
            try {
                setLoading(true);
                const newStatus = !isFavourite;
                setIsFavourite(newStatus);
                const action = newStatus ? "add" : "remove";
                const res = await callApi({
                    method: "POST",
                    api: "/add_remove_fav_search",
                    data: {
                        action_type: "favorite",
                        project_id: projectId,
                        cmd: action,
                    },
                });

                if (!res?.status) {
                    setIsFavourite(!newStatus);
                } else {
                    setIsFavourite(newStatus);
                }
            } catch (error) {
                console.error("Error adding favourite:", error);
                setIsFavourite((prev) => !prev); // rollback on error
            } finally {
                setLoading(false);
            }
        }

    };

    const handleApplyJobSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const plainData = {};
        formData.forEach((value, key) => {
            plainData[key] = value;
        });
        //console.log("Submitting data:", plainData);
        try {
            const res = await callApi({
                method: "POST",
                api: "/applyjob",
                data: plainData,
            });

            if (res.status) {
                Swal.fire({
                    title: "Success",
                    text: "Job applied successfully!",
                    icon: "success",
                    confirmButtonText: "Ok",
                }).then((result) => {
                    if (result.isConfirmed) {
                        setJobApplied(true);
                    }
                });
            } else {
                Swal.fire({
                    title: "Failed",
                    text: "Failed to apply job!",
                    icon: "error",
                    confirmButtonText: "Ok",
                });
            }
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: "Failed to submit application. Try again later.",
                icon: "error",
                confirmButtonText: "Ok",
            });
        }
    };

    const loadMap = () => {
        if (!window.google || !window.google.maps) {
            console.error("Google Maps JavaScript API not loaded yet.");
            return;
        }

        const lat = parseFloat(data?.projectData?.project_location?.location_lat);
        const lng = parseFloat(data?.projectData?.project_location?.location_long);

        // Check if coordinates are valid numbers
        if (isNaN(lat) || isNaN(lng)) {
            console.error("Invalid coordinates:", { lat, lng });
            return;
        }

        const pos = { lat, lng };

        const map = new google.maps.Map(document.getElementById("map"), {
            center: pos,
            zoom: 17,
        });

        new google.maps.Marker({
            position: pos,
            map,
            animation: google.maps.Animation.DROP,
        });
    };

    const styleObject = isSticky ? { position: "fixed", top: 0 } : {}

    return (
        <>
            <div id="stick-sticky-wrapper" className={isSticky ? "sticky-wrapper is-sticky" : "sticky-wrapper"}>
                <div
                    className="filterTop bg-white page-details"
                    id="stick"
                    style={styleObject}
                >
                    <div className="container-lg">
                        <div className="row align-items-center">
                            <aside className="col-md-8">
                                <h4 className="mb-1">Electric vehicles</h4>
                                <h5 className="text-site mb-0">AED 693 200</h5>
                                <ul className="inline-list mb-0">
                                    <li>
                                        Condition:{" "}
                                        <b>
                                            Normal wear and tear for the age of the item, a few problems
                                            here and there
                                        </b>
                                    </li>
                                    <li>
                                        Usage: <b>Used an average amount, as frequently as would be expected</b>
                                    </li>
                                    <li>
                                        Age: <b>1-2 years</b>
                                    </li>
                                    <li>
                                        Warranty: <b>Yes</b>
                                    </li>
                                </ul>
                            </aside>

                            <aside className="col-md-4 text-md-end">
                                <div className="mt-2">
                                    <button
                                        className="btn btn-blue-light fs-6 mb-2 me-1"
                                        onClick={() => openMessage()}
                                    >
                                        <i className="bi bi-envelope"></i> <span>Email</span>
                                    </button>

                                    <button
                                        className="btn btn-primary-light fs-6 mb-2 me-1"
                                        onClick={() => openEnquiry("P")}
                                        id="contact_phone"
                                    >
                                        <i className="bi bi-phone"></i> <span>Phone</span>
                                    </button>

                                    <button
                                        className="btn btn-success-light fs-6 mb-2"
                                        onClick={() => openEnquiry("W")}
                                        id="bi bi-whatsapp"
                                    >
                                        <i className="ri-whatsapp-line"></i> <span>Whatsapp</span>
                                    </button>
                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            </div>

            <Script
                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&loading=async`}
                strategy="afterInteractive"
            />
            <aside className="col-xxl-9 col-lg-8 col-12">
                {/* Price & Actions */}
                <div className="d-flex flex-wrap align-items-center mb-3">
                    <h3 className="flex-grow-1 text-primary">{data?.projectData?.project?.price_currency}   {data?.projectData?.project?.price} </h3>
                    <div>

                        <button
                            onClick={() =>
                                handleFavouriteClick(data?.projectData?.project?.project_id, 'add')
                            }
                            className={`btn btn-white btn-sm me-2 mark_fav ${isFavourite ? "active" : ""}`}
                            data-project-id={data?.projectData?.project?.project_id}
                            data-action={isFavourite ? "remove" : "add"}
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-title="Favorite"
                        >
                            <i className="bi bi-heart"></i> Favourite
                        </button>

                        <button className="btn btn-white btn-sm" id="showShareModal" onClick={() =>
                            setShowShareModal(true)
                        }>
                            <i className="bi bi-share"></i> Share
                        </button>

                        <CustomModal
                            isOpen={showShareModal}
                            onClose={() => setShowShareModal(false)}
                            size='md'
                            header="Share this Ad"
                            body={
                                <div className="modal-body">
                                    <ul className="social-share mb-4">
                                        <li>
                                            <a
                                                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${product_title} ${fullUrl}`)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="ri-whatsapp-fill bg-success"></i><br />Whatsapp
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="ri-facebook-fill bg-blue"></i><br />Facebook
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(product_title)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="ri-twitter-fill bg-black"></i><br />X
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="ri-linkedin-fill bg-info"></i><br />LinkedIn
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href={`mailto:?subject=${encodeURIComponent(product_title)}&body=${encodeURIComponent(fullUrl)}`}
                                            >
                                                <i className="ri-mail-fill bg-primary"></i><br />Email
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            }
                        />

                    </div>
                </div>

                {/* Vehicle Info Card */}
                <div className="card mb-3">
                    <div className="card-body">
                        <h1 className="h4">{data?.projectData?.project?.project_title}</h1>
                        <p className="mb-2 small">
                            <i className="bi bi-geo-alt fs-5"></i> {data?.projectData?.project_location?.location_locality}
                            &nbsp; | &nbsp; Posted On:{" "}
                            <span className="text-muted">{formatDate(data?.projectData?.project?.project_posted_date, 'long')}</span>
                        </p>

                        <ul className="ad-specs">
                            {detailItems.map((item, i) => (
                                <li key={i}>
                                    <div>
                                        <Image
                                            src={item.component_icon_url}
                                            alt={item.component_name}
                                            width={25}
                                            height={25}
                                        />
                                        <span>{item.component_value || "N/A"}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {data?.is_job === 1 && (

                            <div className="d-flex align-items-center gap-3">
                                <button className="btn btn-success mb-2 apply_now d-md-block d-none"
                                    onClick={!jobApplied ? handleApplyJob : undefined}
                                >
                                    {jobApplied ? "Applied" : "Apply Jobs"}
                                </button>

                            </div>

                        )}


                    </div>
                </div>
                {data?.is_job == true && (
                    <div className="alert alert-info"> <span><b>{data?.total_application}</b> others have applied to this job. </span> </div>
                )}

                {data?.is_job == true && (
                    <CustomModal
                        isOpen={showJobModal}
                        onClose={() => setShowJobModal(false)}
                        size="md"
                        header="Apply for this Job"
                        body={
                            <div className="modal-body">
                                <form
                                    id="applyjobform"
                                    className="form-horizontal"
                                    onSubmit={handleApplyJobSubmit}
                                >
                                    <input type="hidden" name="pid" value={projectId} />

                                    <div className="row">
                                        {/* DOB */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>DOB</h5>
                                                <input
                                                    type="hidden"
                                                    name="dob"
                                                    id="dob"
                                                    value={data?.job?.member_detail?.dob || ""}
                                                />
                                                <span>{data?.job?.member_detail?.dob || "-"}</span>
                                            </div>
                                        </div>

                                        {/* Gender */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Gender</h5>
                                                <input
                                                    type="hidden"
                                                    name="gender"
                                                    id="gender"
                                                    value={data?.job?.member_detail?.gender || ""}
                                                />
                                                <span>
                                                    {data?.job?.member_detail?.gender === "M" ? "Male" : "Female"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Nationality */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Nationality</h5>
                                                <input
                                                    type="hidden"
                                                    name="nationality"
                                                    id="nationality"
                                                    value={data?.job?.member_detail?.member_nationality || ""}
                                                />
                                                <span>
                                                    {data?.job?.member_detail?.member_nationality_name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Location */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Location</h5>
                                                <input
                                                    type="hidden"
                                                    name="current_location"
                                                    id="current_location"
                                                    value={data?.job?.member_detail?.member_current_location || ""}
                                                />
                                                <span>
                                                    {data?.job?.addressInfo?.member_current_location?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Career Level */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Career Level</h5>
                                                <input
                                                    type="hidden"
                                                    name="career_level"
                                                    id="career_level"
                                                    value={data?.job?.member_detail.member_career_level || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_career_level?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Education */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Education</h5>
                                                <input
                                                    type="hidden"
                                                    name="education"
                                                    id="education"
                                                    value={data?.job?.member_detail?.member_highest_academy || ""}
                                                />
                                                <span>
                                                    {
                                                        data?.options?.education?.find(
                                                            (edu) => edu.academy_id === data?.job?.member_detail?.member_highest_academy
                                                        )?.name || <i>Not Available</i>
                                                    }
                                                </span>
                                            </div>
                                        </div>

                                        {/* Experience */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Experience</h5>
                                                <input
                                                    type="hidden"
                                                    name="experience"
                                                    id="experience"
                                                    value={data?.job?.member_detail?.member_yrs_of_exp || ""}
                                                />
                                                <span>
                                                    {
                                                        data?.job?.member_detail?.member_yrs_of_exp || <i>Not Available</i>
                                                    }
                                                </span>
                                            </div>
                                        </div>

                                        {/* Position */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Position</h5>
                                                <input
                                                    type="hidden"
                                                    name="current_position"
                                                    id="current_position"
                                                    value={data?.job?.member_detail.member_current_position || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_current_position?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Employer */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Employer</h5>
                                                <input
                                                    type="hidden"
                                                    name="employer"
                                                    id="employer"
                                                    value={data?.job?.member_detail.member_current_company || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_current_company || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Salary Expectations</h5>
                                                <input
                                                    type="hidden"
                                                    name="salary_expectation"
                                                    id="salary_expectation"
                                                    value={data?.job?.member_detail.member_salary_expectation || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_salary_expectation?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Commitment Level */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Commitment Level</h5>
                                                <input
                                                    type="hidden"
                                                    name="commitment"
                                                    id="commitment"
                                                    value={data?.job?.member_detail.member_commitment || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_commitment?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Notice Period */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Your Notice Period</h5>
                                                <input
                                                    type="hidden"
                                                    name="notice_period"
                                                    id="notice_period"
                                                    value={data?.job?.member_detail.member_notice_period || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_notice_period?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Visa Status */}
                                        <div className="col-md-6">
                                            <div className="submit-field">
                                                <h5>Visa Status</h5>
                                                <input
                                                    type="hidden"
                                                    name="visa_status"
                                                    id="visa_status"
                                                    value={data?.job?.member_detail.member_visa_status || ""}
                                                />
                                                <span>
                                                    {data?.job?.professionalInfo?.member_visa_status?.name || "-"}
                                                </span>
                                            </div>
                                        </div>

                                        {/* CV Summary */}
                                        <div className="col-12">
                                            <div className="submit-field">
                                                <h5>Your CV Summary</h5>
                                                <input
                                                    type="hidden"
                                                    name="cv_summary"
                                                    id="cv_summary"
                                                    value={data?.job?.member_detail.member_cv_summary || ""}
                                                />
                                                <span>{data?.job?.member_detail.member_cv_summary || "--"}</span>
                                            </div>
                                        </div>

                                        {/* CV File */}
                                        <div className="col-md-7">
                                            <div className="submit-field">
                                                <h5>Your CV</h5>
                                                {data?.job?.member_detail?.cv_detail?.file_url ? (
                                                    <a
                                                        href={data?.job?.member_detail.cv_detail.file_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Image
                                                            src="/images/doc.png"
                                                            alt="CV"
                                                            className="me-2"
                                                            height="48"
                                                            width="35"
                                                        />
                                                        {data?.job?.member_detail.cv_detail.original_name}
                                                    </a>
                                                ) : (
                                                    <i>CV Not Available</i>
                                                )}
                                                <input
                                                    type="hidden"
                                                    name="user_resume"
                                                    value={data?.job?.member_detail?.cv_detail?.server_name || ""}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn-primary mt-3 applyBtn">
                                        Apply
                                    </button>
                                </form>
                            </div>
                        }
                    />
                )}

                {/* Overview */}
                <div className="card mb-3">
                    <div className="card-header">
                        <h4>
                            {data?.is_property == true
                                ? "Property Info"
                                : data?.is_job == true
                                    ? "Detail Info"
                                    : "Overview"}
                        </h4>
                    </div>
                    <div className="card-body">
                        <div className="row -mb-3">
                            {overviewItems.map((spec, i) => (
                                <div className="col-lg-6 col-12" key={i}>
                                    <div className="d-flex flex-wrap mb-3">
                                        <div className="col-6">
                                            <h5>{spec.component_name}</h5>
                                        </div>
                                        <div className="col-6">{spec.component_value || "—"}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Description */}

                <Description desc={data} />

                <div className="card">
                    <div className="card-header">
                        <h4>Location</h4>
                        <p>{data?.projectData?.project_location?.location_locality}</p>
                    </div>
                    <div className="card-body">
                        <div id="map" style={{ height: '280px' }} className="card-body d-flex justify-content-center align-items-center bg-white mb-3">
                            <button className="btn btn-outline-primary" onClick={loadMap}>
                                Show map
                            </button>
                        </div>
                    </div>
                </div>

                <div className="my-3 text-center">
                    <p>
                        <Link
                            href="#"
                            className="btn btn-link btn-sm text-dark-hover report_project"
                            data-project-id="21251"
                            data-action="add"
                        >
                            <i className="bi bi-flag fs-5"></i> Report this ad
                        </Link>
                    </p>
                </div>

                {/* Similar Ads */}
                {/* <h4>Similar Ads</h4>
                <div className="owl-carousel owl-theme owl-carousel-ads owl-stagePadding owl-loaded owl-drag">
                    <div className="owl-stage-outer">
                        <div className="owl-stage d-flex flex-row flex-wrap">
                            {data.projectData.project_component_data.map((item, index) => (
                                <div
                                    key={index}
                                    className="owl-item"
                                    style={{ width: "235.833px", marginRight: "15px" }}
                                >
                                    <article className="card card-ads ads-thumb-view border-0">
                                        <div className="card-image">
                                            <Link href={item.href} title={item.title}>
                                                <Image
                                                    src={item.img}
                                                    alt={item.title}
                                                    width={300}
                                                    height={200}
                                                    className="card-img-top"
                                                />
                                            </Link>
                                        </div>
                                        <div className="card-body">
                                            <h6 className="text-primary">{item.price}</h6>
                                            <h5 className="card-title">
                                                <Link href={item.href} title={item.title}>
                                                    {item.title}
                                                </Link>
                                            </h5>
                                            <p className="mb-2">
                                                <span>{item.category}</span>
                                            </p>
                                            <p className="small text-muted location mb-0">
                                                <i className="ri-map-pin-line"></i> {item.location}
                                            </p>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div> */}

                {/* Nav buttons (optional static icons) */}
                {/* <div className="owl-nav d-flex justify-content-between mt-3">
                        <button type="button" className="owl-prev btn btn-light btn-sm">
                            <span className="icon-line-awesome-angle-left" aria-label="Previous"></span>
                        </button>
                        <button type="button" className="owl-next btn btn-light btn-sm">
                            <span className="icon-line-awesome-angle-right" aria-label="Next"></span>
                        </button>
                    </div>
                </div> */}

                {/* Advertisement */}
                <div className="ad-banner text-center margin-top-20 margin-bottom-20">
                    <div className="advdata">
                        <Link
                            href="https://www.bestfreelancerscript.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {/* <Image
                                src="https://beta.dbizle.com/userupload/advertisement/"
                                alt="Advertisement"
                                width={728}
                                height={90}
                                className="img-fluid"
                            /> */}
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default MainDetails;