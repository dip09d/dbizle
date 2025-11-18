"use client";
import React, { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useAuth } from "@/context/authContext/authContext";
import useLoginModal from "@/hoocks/useLoginModal";
import LoginModal from "../modals/LoginModal";
import SaveSearchModal from "../modals/SaveSearchModal";

const ListTopSection = ({ fullRes }) => {
    // const { user } = useAuth();
    const user = null;
    const { show, message, openLoginModal, closeLoginModal } = useLoginModal();
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const [saveSearchModal, setSaveSearchModal] = useState(false);

    const currentSort = searchParams.get("sort") || "n2o";

    const sortOptions = [
        { label: "Newest to Oldest", value: "n2o" },
        { label: "Oldest to Newest", value: "o2n" },
        { label: "Price High to Low", value: "p_h2" },
        { label: "Price Low to High", value: "p_l2h" },
    ];

    const handleSortChange = (e) => {
        const newSort = e.target.value;
        const params = new URLSearchParams(searchParams);
        params.set("sort", newSort);
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleSaveSearch = () => {
        if(!user) {
            openLoginModal("You need to log in to continue.");
            return;
        }
        setSaveSearchModal(true);
    }


    return (
        <>
            <div id="accordionExample" className="accordion mb-3">
                <div className="mb-3">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item">
                            <a href="#">
                                <i className="ri-home-4-line fs-5"></i>
                            </a>
                        </li>
                    </ol>
                </div>
            </div>

            <div className="d-md-flex justify-content-between mb-3">
                <h3 className="page-title mb-md-0">
                    All in the UAE:{" "}
                    <small className="text-muted">{fullRes?.total || 0} ads</small>
                </h3>

                <div className="d-flex gap-2">
                    <a
                        href="javascript:void(0)"
                        className="btn btn-sm btn-primary mobile-filter-btn d-lg-none"
                    >
                        <i className="icon-feather-filter"></i>
                    </a>

                    <div className="sort-by sortby-group d-flex align-items-center">
                        <span className="sortby-group-text me-2">Sort by:</span>
                        <div className="position-relative">
                            <select
                                name="sort"
                                className="form-select form-select-sm pe-4"
                                value={currentSort}
                                onChange={handleSortChange}
                                style={{ minWidth: "180px" }}
                            >
                                {sortOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            <i
                                className="ri-arrow-down-s-line position-absolute"
                                style={{
                                    right: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    pointerEvents: "none",
                                    color: "#666",
                                }}
                            ></i>
                        </div>
                    </div>


                    <button className="btn btn-white btn-sm float-sm-end save_search" onClick={handleSaveSearch}>
                        <i className="ri-bookmark-line"></i> Save Search
                    </button>
                </div>
            </div>
            <LoginModal show={show} onHide={closeLoginModal} message={message} />
            <SaveSearchModal show={saveSearchModal} handleClose={() => setSaveSearchModal(false)}  />
        </>
    );
};

export default ListTopSection;
