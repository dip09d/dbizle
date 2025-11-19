"use client";
import React, { useEffect, useState } from "react";
import { callApi } from '@/utils/callApi';
import style from './job.module.css'

const JobListing = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const res = await callApi({
        method: "GET",
        api: "/my_jobs",
      });
      if (res?.status === 1) {
        setJobs(res.data.all_projects || []);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className={`dashboard-box ${style.job}`}>
      {/* Headline */}
      <div className="headline">
        <h4>Job Listing</h4>
      </div>

      <div className="content">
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
        ) : jobs.length === 0 ? (
          <div className="text-center p-4">No job listings found.</div>
        ) : (
          <ul className="dashboard-box-list" id="ajax_table">
            {jobs.map((job) => (
              <li key={job.project_id}>
                {/* Job Listing */}
                <div className="job-listing">
                  <div className="job-listing-details">
                    <div className="job-listing-description">
                      <h3 className="job-listing-title">
                        <a
                          href={job.ads_details_url}
                          title={job.project_title}
                        >
                          {job.project_title}
                        </a>
                        <span
                          className={`dashboard-status-button ${job.status === "Active" ? "green" : "red"
                            }`}
                        >
                          {job.status}
                        </span>
                        {job.note && (
                          <a
                            href="#"
                            data-bs-placement="top"
                            title={job.note}
                          >
                            <i className="bi bi-info-circle"></i>
                          </a>
                        )}
                      </h3>

                      {/* Job Listing Footer */}
                      <div className="job-listing-footer">
                        <ul>
                          <li>
                            <i className="bi bi-hash"></i> {job.project_id}
                          </li>
                          <li>
                            <i className="bi bi-geo-alt"></i> {job.state_name}
                          </li>
                          <li>
                            <i className="bi bi-calendar"></i>{" "}
                            {new Date(
                              job.project_posted_date
                            ).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </li>
                          <li>
                            <i className="bi bi-file-earmark-text"></i>{" "}
                            {job.total_application} Applied
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buttons to Right */}
                <div className="buttons-to-right">
                  <a
                    href={job.ads_details_url}
                    className="btn btn-sm btn-outline-danger ico"
                    title="View Details"
                    data-bs-placement="top"
                  >
                    <i className="bi bi-eye"></i>
                  </a>
                  &nbsp;
                  <a
                    href={job.application_url}
                    className="btn btn-sm btn-outline-danger ico"
                    title="View Application"
                    data-bs-placement="top"
                  >
                    <i className="bi bi-file-earmark"></i>
                  </a>
                  &nbsp;
                  <a
                    href="#"
                    className="btn btn-sm btn-outline-danger ico del_project"
                    data-project-id={job.project_id}
                    title="Remove"
                    data-bs-placement="top"
                  >
                    <i className="bi bi-trash"></i>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default JobListing;
