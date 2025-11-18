"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hoocks/useFetch";
import UlLoader from "../loader/UlLoader";
import NoResult from "../no-result/NoResult";

const TABS = [
  { key: "0", label: "Pending", badgeClass: "text-bg-warning" },
  { key: "3", label: "Shortlisted", badgeClass: "text-bg-info" },
  { key: "4", label: "Interviewed", badgeClass: "text-bg-primary" },
  { key: "2", label: "Rejected", badgeClass: "text-bg-danger" },
  { key: "1", label: "Hired", badgeClass: "text-bg-success" },
];

const AllApplicationContainer = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "0";
  const [activeTab, setActiveTab] = useState(initialTab);
  const initialType = searchParams.get('type') || "";
  const [activeType, setActiveType] = useState(initialType); 

  const { data, setData, loading, reFetch, loadMore, showLoadMoreBtn } =
    useFetch({
      api: `/get-all-application?tab=${activeTab}&type=${activeType}`,
      deps: [activeTab, activeType],
      resetPageOnDepsChange: true
    });

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    router.push(`?tab=${tabKey}`, { scroll: false });
  };

  const handleTypeChange = (e) => {
    const value = e.target?.value || "";
    setActiveType(value);
    const query = new URLSearchParams({
      tab: activeTab,
      type: value,
    }).toString();
    router.push(`?${query}`, { scroll: false });
  }

  return (
    <>
      <div className="headline mb-3">
        <div className="row">
          <div className="col-sm">
            <h3>Applications Listing</h3>
          </div>

          <div className="col-sm-auto">
            <select className="form-select form-select-sm" onChange={handleTypeChange}>
              <option value="">All Jobs</option>
              <option value="23">A great title needs at least 60 characters.</option>
              <option value="24">Purchase Assistant Cum Email Controller</option>
              <option value="25">
                Accountant needed urgently for our organization
              </option>
              <option value="17772">software engineere</option>
              <option value="17786">software engineere</option>
              <option value="17964">DUMMY DATA</option>
              <option value="19061">assasasasas</option>
            </select>
          </div>
        </div>
      </div>

      <div className="dashboard-box">
        <div className="headline pb-0">
          <ul className="nav nav-underline">
            {TABS.map((tab) => (
              <li className="nav-item" key={tab.key}>
                <a
                  role="button"
                  className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
                  onClick={() => handleTabChange(tab.key)}
                >
                  {tab.label}{" "}
                  <span className={`badge rounded-pill ms-2 ${tab.badgeClass}`}>
                    0
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="content">
          <ul className="dashboard-box-list">
            {loading && (
              <UlLoader />
            )}
            {!loading && (data?.length == 0 || !data) && (
              <NoResult />
            )}
            {!loading && data?.length > 0 && data?.map((ap, i) => {
              return (
                <li key={i}>
                  <div className="job-listing">
                    <a href="#" className="job-listing-company-logo">
                      <img
                        src="https://beta.dbizle.com/themes/default/assets/images/default/thumb/default-member-logo.png"
                        alt="Bappaditya sing"
                        className="rounded-circle"
                        height="64"
                        width="64"
                      />
                    </a>

                    <div className="job-listing-details">
                      <div className="job-listing-description">
                        <h3 className="job-listing-title">
                          <a
                            href="https://beta.dbizle.com/jobs/candidate_details/25/23"
                            title="Bappaditya sing"
                          >
                            Bappaditya sing
                          </a>
                        </h3>

                        <div className="job-listing-footer mb-2">
                          <ul>
                            <li>
                              <i className="icon-feather-map-pin"></i>
                            </li>
                            <li>
                              <i className="icon-feather-calendar"></i> 03 Mar,2025
                            </li>
                          </ul>

                          <span className="text-muted">
                            <i className="ri-calendar-line"></i> Schedule :
                          </span>{" "}
                          <span className="badge text-uppercase bg-success-subtle text-success">
                            11 Aug, 2025 08:09
                          </span>
                          <br />

                          <span className="text-muted">
                            <i className="icon-feather-map-pin"></i> Venue :
                          </span>{" "}
                          <span className="badge text-uppercase bg-success-subtle text-success">
                            ruby
                          </span>
                        </div>

                        <div className="d-flex gap-2 flex-wrap">
                          <button className="btn btn-sm btn-outline-success">
                            Hire
                          </button>

                          <button className="btn btn-sm btn-outline-primary">
                            Re Schedule Interview
                          </button>

                          <button className="btn btn-sm btn-outline-danger">
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0 d-none d-md-inline text-md-end">
                      <span className="badge text-uppercase bg-primary-subtle text-primary">
                        Call for Interview
                      </span>
                      <div className="clearfix mb-2"></div>
                    </div>
                  </div>
                </li>
              )
            })}
            {!loading && showLoadMoreBtn && (
              <div className="text-center mt-3 mb-3">
                <button
                  className="btn btn-outline-primary px-4"
                  onClick={loadMore}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Loading...
                    </>
                  ) : (
                    "Load More"
                  )}
                </button>
              </div>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default AllApplicationContainer;
