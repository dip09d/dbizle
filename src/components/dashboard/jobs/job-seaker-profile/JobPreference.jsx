import React from 'react'

const JobPreference = () => {
    return (
        <div className="dashboard-box mb-0">
            <div className="headline d-flex">
                <h4>Job Preference</h4>
                <a
                    href="javascript:void(0)"
                    className="gray ico float-end edit_jobpref_info"
                    data-tippy-placement="top"
                    data-tippy=""
                    data-original-title="Edit"
                >
                    <i className="ri-pencil-fill"></i>
                </a>
            </div>

            <div className="content with-padding">
                <div className="row">
                    <div className="col-sm" id="jobprefLoad">
                        <div className="row -mb-3">
                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">Preferred Job Role</p>
                                    <p>develop</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">Preferred Industry</p>
                                    <p>Software</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">Expected Joining Date</p>
                                    <p>12th Aug 2025</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">Remote Work Preference</p>
                                    <p>Yes</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">Country</p>
                                    <p>UAE</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">State</p>
                                    <p>Abu Dhabi</p>
                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                                <div className="submit-field">
                                    <p className="small text-muted mb-1">City</p>
                                    <p>city1</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-sm"
                        id="jobprefLoadForm"
                        style={{ display: "none" }}
                    ></div>
                </div>
            </div>
        </div>
    )
}

export default JobPreference
