import useForm from '@/hoocks/useForm';
import React, { useState } from 'react';

const PersonalDetails = ({ profileData, style }) => {
  const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.personalDetails);
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = () => {
    const isValidated = checkRequiredValidation([]);
    if (!isValidated) return;
    console.log("form data", formData);
  }

  const handleCancel = () => {
    setFormData(profileData?.personalDetails);
    setIsEditing(false);
  }


  return (
    <div className={`dashboard-box ${style.personal_details}`}>
      <div className="headline d-flex">
        <h4>Personal Details</h4>
        <a
          role="button"
          className="gray ico float-end edit_agent_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>
      {!isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm" id="agentLoad">
              <div className="row -mb-3">
                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Broker Name</p>
                    <p>{formData?.brokerName}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Broker Email</p>
                    <p>{formData?.brokerEmail}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Broker Phone Number</p>
                    <p>{formData?.brokerPhone}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Alternative Phone Number</p>
                    <p>{formData?.brokerAlternativePhone}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Date of Birth</p>
                    <p>{formData?.dateOfBirth}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm" id="agentLoadForm">
              <div className="row gx-3">
                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.brokerName ? "is-invalid" : ""}`}
                      value={formData?.brokerName}
                      onChange={handleChange}
                      readOnly
                      disabled
                    />
                    <label>Broker Name</label>
                    {errors?.brokerName && <div className="invalid-feedback">{errors.brokerName}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.brokerEmail ? "is-invalid" : ""}`}
                      name="brokerEmail"
                      value={formData?.brokerEmail}
                      onChange={handleChange}
                    />
                    <label>Email Address</label>
                    {errors?.brokerEmail && <div className="invalid-feedback">{errors.brokerEmail}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.brokerPhone ? "is-invalid" : ""}`}
                      name="brokerPhone"
                      value={formData.brokerPhone}
                      onChange={handleChange}
                    />
                    <label>Phone Number</label>
                    {errors?.brokerPhone && <div className="invalid-feedback">{errors.brokerPhone}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.brokerAlternativePhone ? "is-invalid" : ""}`}
                      name="brokerAlternativePhone"
                      value={formData.brokerAlternativePhone}
                      onChange={handleChange}
                    />
                    <label>Alternative Phone Number</label>
                    {errors?.brokerAlternativePhone && (
                      <div className="invalid-feedback">{errors.brokerAlternativePhone}</div>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.dob ? "is-invalid" : ""}`}
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      readOnly
                      disabled
                    />
                    <label>Date of Birth</label>
                    {errors?.dob && <div className="invalid-feedback">{errors.dob}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating mb-4">
                    <select
                      className={`form-select ${errors?.gender ? "is-invalid" : ""}`}
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      disabled
                    >
                      <option value="">-Select-</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                    </select>
                    <label>Gender</label>
                    {errors?.gender && <div className="invalid-feedback">{errors.gender}</div>}
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary me-2 agentUpdateBTN" onClick={handleUpdate}>
                Update
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>

      )}
    </div>
  );
};

export default PersonalDetails;
