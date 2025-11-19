"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { callApi } from "@/utils/callApi";
import { ads_noimage } from "@/constants";
import style from './ads.module.css'
const MyadsList = () => {
    const [ads, setAds] = useState([]);
    const [activeTab, setActiveTab] = useState("all");
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchAds = async (page = 1) => {
        setLoading(true);
        try {
            const response = await callApi({
                method: "GET",
                api: `/my_ads?page=${page}`, // replace with your endpoint
            });

            const projects = response.data?.all_projects || [];
            // Map API fields to our component fields
            const mappedAds = projects.map(ad => ({
                id: ad.project_id,
                title: ad.project_title,
                image: ad.project_image || ads_noimage,
                status: ad.status.toLowerCase() === "active" ? "Active" : ad.status.toLowerCase() === "pending" ? "Pending" : "Expired",
                statusClass: ad.status.toLowerCase() === "active" ? "green" : ad.status.toLowerCase() === "pending" ? "yellow" : "red",
                posted: ad.posted_ago,
                views: parseInt(ad.no_of_views) || 0,
                contactCount: ad.no_of_contact || 0,
                featured: ad.is_featured === 1,
            }));

            setAds(mappedAds);
            setTotalPages(response.data?.total_page || 1);
        } catch (err) {
            console.error("Failed to fetch ads:", err);
            setAds([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAds(currentPage);
    }, [currentPage]);

    const counts = {
        all: ads.length,
        pending: ads.filter(ad => ad.status.toLowerCase() === "pending").length,
        active: ads.filter(ad => ad.status.toLowerCase() === "active").length,
        expired: ads.filter(ad => ad.status.toLowerCase() === "expired").length,
    };

    const filteredAds = activeTab === "all" ? ads : ads.filter(ad => ad.status.toLowerCase() === activeTab);

    return (
        <>
            <div className={`dashboard-box ${style.ads}`}>
                <div className="headline"><h4>My Advertisement</h4></div>

                {/* Tabs */}
                <div className="headline pb-0">
                    <ul className="nav nav-underline column-gap-4">
                        {[
                            { key: "all", label: "All", badgeClass: "bg-danger" },
                            { key: "pending", label: "Pending", badgeClass: "text-bg-info" },
                            { key: "active", label: "Active", badgeClass: "bg-success" },
                            { key: "expired", label: "Expired", badgeClass: "bg-secondary" },
                        ].map(tab => (
                            <li className="nav-item" key={tab.key}>
                                <button
                                    className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
                                    onClick={() => setActiveTab(tab.key)}
                                >
                                    {tab.label}
                                    <span className={`badge ${tab.badgeClass} rounded-pill ms-2`}>
                                        {counts[tab.key]}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Ads List */}
                <div className="content">
                    <ul className="dashboard-box-list my-ads-list">
                        {loading ? (
                            <div className="text-center p-4">
                                <div
                                    className="spinner-border text-primary"
                                    style={{ width: "2.5rem", height: "2.5rem" }}
                                    role="status"
                                >
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : filteredAds.length > 0 ? (
                            filteredAds.map(ad => (
                                <li key={ad.id}>
                                    <div className="job-listing width-adjustment">
                                        <div className="job-listing-company-logo">
                                            <img src={ad.image} alt={ad.title} height="56" width="84" />
                                        </div>

                                        <div className="job-listing-details">
                                            <div className="job-listing-description">
                                                <h5 className="job-listing-title">
                                                    <Link href={`/item/${ad.id}`}>{ad.title}</Link>{" "}
                                                    <span className={`dashboard-status-button ${ad.statusClass}`}>
                                                        {ad.status}
                                                    </span>
                                                </h5>

                                                <div className="job-listing-footer mb-3">
                                                    <ul>
                                                        <li><i className="bi bi-clock"></i> <b>Posted</b> {ad.posted}</li>
                                                        <li><i className="bi bi-eye"></i> {ad.views}</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="buttons-to-right single-right-button">
                                        {ad.featured && (
                                            <Link
                                                href={`/dashboard/makefeatured/${ad.id}`}
                                                className="btn btn-warning btn-sm fs-5 me-1"
                                                title="Make Featured"
                                            >
                                                <i className="bi bi-award-fill"></i>
                                            </Link>
                                        )}
                                        <Link
                                            href={`/projectclient/application/${ad.id}`}
                                            className={`btn btn-outline-primary btn-sm fs-5 me-1 ${ad.contactCount === 0 ? "disabled" : ""}`}
                                            title="Manage Contact"
                                        >
                                            <i className="bi bi-telephone-fill"></i>
                                            <span className="button-info">{ad.contactCount}</span>
                                        </Link>
                                        <button
                                            className="btn btn-outline-danger btn-sm fs-5 ico"
                                            onClick={() => console.log("Delete", ad.id)}
                                            title="Remove"
                                        >
                                            <i className="bi bi-trash-fill"></i>
                                        </button>
                                    </div>
                                </li>
                            ))
                        ) : (
                            <p className="text-center py-3 mb-0">No advertisement found.</p>
                        )}
                    </ul>
                </div>
            </div>

            {/* Pagination */}
            <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>«</button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <li key={page} className={`page-item ${currentPage === page ? "active" : ""}`}>
                        <button className="page-link" onClick={() => setCurrentPage(page)}>{page}</button>
                    </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>»</button>
                </li>
            </ul>
        </>
    );
};

export default MyadsList;
