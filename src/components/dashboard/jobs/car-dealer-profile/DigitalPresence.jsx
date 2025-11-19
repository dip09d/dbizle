"use client";
import useForm from "@/hoocks/useForm";
import React, { useState } from "react";

const DigitalPresence = ({ profileData, style }) => {
  const {
    formData,
    setFormData,
    handleChange,
    checkRequiredValidation,
    resetForm,
    errors,
  } = useForm(
    profileData?.digitalPresence || {
      formtype: "cardealer_digital_details",
      website_url: "",
      social_links: "",
      reviews_link: "",
      errors: {},
    }
  );

  const [isEditing, setIsEditing] = useState(false);


const handleUpdate = () => {
    console.log("update", formData);
}
const handleCancel = () => {
    setFormData(profileData?.digitalPresence);
    setIsEditing(false);
}

  return (
    <div className={`dashboard-box mb-0 ${style.digital_presence}`}>
      <div className="headline d-flex">
        <h4>Digital Presence</h4>
        <a
          role="button"
          className="gray ico float-end edit_cardealer_digital_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm" id="cardealerDigitalLoad">
              <div className="row -mb-3">
                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Website URL</p>
                    <p>{formData?.website_url || "—"}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Social Links</p>
                    <p>{formData?.social_links || "—"}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Reviews Link</p>
                    <p>{formData?.reviews_link || "—"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditing && (
        <div className="content with-padding">

          <div className="row gx-3">
            <div className="col-md-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  name="website_url"
                  value={formData?.website_url || ""}
                  onChange={handleChange}
                  placeholder="Website URL"
                />
                <label>Website URL</label>
                {errors?.website_url && (
                  <span className="rerror">{errors.website_url}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  name="social_links"
                  value={formData?.social_links || ""}
                  onChange={handleChange}
                  placeholder="Social Links"
                />
                <label>Social Links</label>
                {errors?.social_links && (
                  <span className="rerror">{errors.social_links}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  name="reviews_link"
                  value={formData?.reviews_link || ""}
                  onChange={handleChange}
                  placeholder="Reviews Link"
                />
                <label>Reviews Link</label>
                {errors?.reviews_link && (
                  <span className="rerror">{errors.reviews_link}</span>
                )}
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary me-2 cardealerDigitalUpdateBTN">
            Update
          </button>
          <a
            href="#"
            className="btn btn-secondary"
            id="cancel_personal_cardealer_digital_info"
            onClick={handleCancel}
          >
            Cancel
          </a>
        </div>
      )}
    </div>
  );
};

export default DigitalPresence;
