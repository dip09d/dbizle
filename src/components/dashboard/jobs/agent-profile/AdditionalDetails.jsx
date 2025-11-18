import React from 'react'

const AdditionalDetails = () => {
    return (
        <div class="dashboard-box">
            <div class="headline d-flex">
                <h4>Additional Details</h4>
                <a href="javascript:void(0)" class="gray ico float-end edit_additional_info" data-tippy-placement="top" data-tippy="" data-original-title="Edit">
                    <i class="ri-pencil-fill"></i>
                </a>
            </div>
            <div class="content with-padding">
                <div class="row">
                    <div class="col-sm" id="additionalLoad">
                        <div class="row -mb-3">
                            <div class="col-12">
                                <div class="submit-field">
                                    <p class="small text-muted mb-1">About me/Company Bio</p>
                                    <p>hi</p>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="submit-field">
                                    <p class="small text-muted mb-1">Social</p>
                                    <p>https://www.go.com/</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-sm" id="additionalLoadForm" style="display: none"></div>
                </div>
            </div>
        </div>

    )
}

export default AdditionalDetails
