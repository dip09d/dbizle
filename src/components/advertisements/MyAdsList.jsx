"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { callApi } from "@/utils/callApi";
import Image from "next/image";
import { getStatus } from "@/utils/getStatus";
import Link from "next/link";
import { getStatusClass } from "@/utils/getStatusClass";

const MyAdsList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentKey = searchParams.get("key");
  const [activeKey, setActiveKey] = useState(currentKey || "");
  const [adsList, setAdsList] = useState([]);


  const getMyAdvertisement = async () => {
    try {
        const res = await callApi({
            api: `/my_ads`,
            method: "GET"
        })
        if(res && res?.status == 1) {
            setAdsList(res?.data?.all_projects || []);
        }
    } catch (error) {
        console.error(error?.message || "Something Went Wrong");
    }
  }

  useEffect(() => {
    if(typeof window !== 'undefined') {
        getMyAdvertisement();
    }
  }, [activeKey])

  const handleLinkClick = (key) => {
    setActiveKey(key);
    const newUrl = key ? `/projectclient/all?key=${key}` : `/projectclient/all`;
    router.replace(newUrl, { scroll: false });
  };


  return (
    <>
      <div className="headline">
        <h4>My Advertisement</h4>
      </div>

      <div className="headline pb-0">
        <ul className="nav nav-underline column-gap-4">
          <li className="nav-item">
            <a
              role="button"
              onClick={() => handleLinkClick("")}
              className={`nav-link ${activeKey === "" ? "active" : ""}`}
            >
              All<span className="badge bg-danger rounded-pill ms-2">63</span>
            </a>
          </li>
          <li className="nav-item">
            <a
              role="button"
              onClick={() => handleLinkClick("1")}
              className={`nav-link ${activeKey == 1 ? "active" : ""}`}
            >
              Pending<span className="badge text-bg-info rounded-pill ms-2">24</span>
            </a>
          </li>
          <li className="nav-item">
            <a
              role="button"
              onClick={() => handleLinkClick("2")}
              className={`nav-link ${activeKey == 2 ? "active" : ""}`}
            >
              Active<span className="badge bg-danger rounded-pill ms-2">31</span>
            </a>
          </li>
          <li className="nav-item">
            <a
              role="button"
              onClick={() => handleLinkClick("6")}
              className={`nav-link ${activeKey == 6 ? "active" : ""}`}
            >
              Expired<span className="badge bg-success rounded-pill ms-2">0</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="content">
        <ul className="dashboard-box-list my-ads-list">
          {adsList?.length > 0 && adsList.map((ads, i) => (
            <li key={i}>
              <div className="job-listing width-adjustment">
                <div className="job-listing-company-logo">
                  <Image
                    src={ads?.project_image}
                    alt=""
                    height="56"
                    width="84"
                  />
                </div>

                <div className="job-listing-details">
                  <div className="job-listing-description">
                    <h5 className="job-listing-title">
                      <a href="#">{ads?.project_title}</a>
                      {/* <span className={`dashboard-status-button ${getStatusClass(ads?.project_status)}`}>
                        {getStatus(ads?.project_status)}
                      </span> */}
                    </h5>

                    <div className="job-listing-footer mb-3">
                      <ul>
                        <li>
                          <i className="ri-time-line"></i> <b>Posted</b> {ads?.posted_ago}
                        </li>
                        <li>
                          <i className="ri-eye-line"></i> {ads?.no_of_views}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="buttons-to-right single-right-button">
                <a
                  href="#"
                  className="btn btn-outline-primary btn-sm fs-5 me-1 disabled"
                  title="Manage Contact"
                >
                  <i className="ri-phone-fill"></i>
                  <span className="button-info">0</span>
                </a>

                <Link
                  href={`/postproject/edit/${ads?.project_id}`}
                  className="btn btn-outline-primary btn-sm fs-5 me-1"
                  title="Edit"
                >
                  <i className="ri-pencil-fill"></i>
                </Link>

                <a
                  href="#"
                  className="btn btn-outline-danger btn-sm fs-5 ico del_project"
                  title="Remove"
                >
                  <i className="ri-delete-bin-fill"></i>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default MyAdsList;
