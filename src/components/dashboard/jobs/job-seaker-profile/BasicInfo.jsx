import ProfilePicModal from '@/components/modals/ProfilePicModal';
import useForm from '@/hoocks/useForm';
import useToggle from '@/hoocks/useToggle';
import React, { useState } from 'react'
import { default_profile_image } from '@/constants'; 

const BasicInfo = ({ profileData , style}) => {
  const { formData, setFormData, handleChange, resetForm, errors, checkRequiredValidation } = useForm(profileData?.basic);
  const [isEditing, setIsEditing] = useState(false);
  const { value: toggleValue, toggle, closeToggle } = useToggle({ profilePicModal: false });


  const handleUpdateClick = async () => {
    const isValidated = checkRequiredValidation(["name", "dob", "nationality", "gender"]);
    if(!isValidated) return;
    console.log("formData", formData)
  }

  const handleCancel = () => {
    setFormData(profileData?.basic);
    setIsEditing(false);
  }


  return (
    <>
    <div className={`dashboard-box ${style.basic_info}`}>
      <div className="headline d-flex">
        <h4>Basic Information</h4>
        <a
          role="button"
          className="gray ico float-end edit_account_info"
          onClick={(e) => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>
      <div className="content with-padding">
        <div className="row">
          <div className="col-sm-auto mb-3 mb-sm-0">
            <div
              className="avatar-wrapper rounded-circle mx-auto"
              id="crop-avatar-dashboard"
            >
              <img
                src={formData?.avatar || default_profile_image}
                alt="Avatar"
              />
              <a
                role="button"
                className="edit_logo_btn btn btn-light btn-circle text-primary"
                onClick={() => toggle("profilePicModal")}
              >
                <i className="bi bi-pencil-fill"></i>
              </a>
            </div>
          </div>
          {!isEditing && (
            <div className="col-sm" id="accountLoad">
              <div className="row">
                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Name</p>
                    <p>{formData?.name}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">DOB</p>
                    <p>{formData?.dob}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Nationality</p>
                    <p>{formData?.nationality}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Gender</p>
                    <p>{formData?.gender}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isEditing && (
            <div className="col">
              <div className="row gx-3">
                <div className="col-md-4">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                      name="name"
                      id="name"
                      placeholder="Enter Name"
                      value={formData?.name}
                      onChange={handleChange}
                    />
                    <label htmlFor="name">Name</label>
                    {errors?.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="form-floating mb-4">
                    <select
                      className={`form-select ${errors?.gender ? 'is-invalid' : ''}`}
                      name="gender"
                      value={formData?.gender}
                      onChange={handleChange}
                    >
                      <option value="">-Select-</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                    </select>
                    <label htmlFor="gender">Gender</label>
                    {errors?.gender && <div className="invalid-feedback">{errors.gender}</div>}
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="form-floating mb-4">
                    <select
                      className={`form-select ${errors?.nationality ? 'is-invalid' : ''}`}
                      name="nationality"
                      value={formData?.nationality}
                      onChange={handleChange}
                    >
                      <option value="">-Select-</option>
                      <option value="IN">India</option>
                      <option value="RW">Rwanda</option>
                      <option value="CH">Switzerland</option>
                      <option value="SY">Syria</option>
                      <option value="ARE">UAE</option>
                      <option value="uni">USA</option>
                    </select>
                    <label htmlFor="nationality">Nationality</label>
                    {errors?.nationality && <div className="invalid-feedback">{errors.nationality}</div>}
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="form-floating mb-2">
                    <input
                      type="text"
                      className={`form-control ${errors?.dob ? 'is-invalid' : ''}`}
                      name="dob"
                      id="dob_input"
                      value={formData?.dob}
                      onChange={handleChange}
                    />
                    <label htmlFor="dob_input">DOB</label>
                    {errors?.dob && <div className="invalid-feedback">{errors.dob}</div>}
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="photo"
                      name="hide_photo"
                      checked={formData?.hide_photo}
                      onChange={handleChange}
                    />
                    <label
                      className="form-check-label text-muted fst-italic small"
                      htmlFor="photo"
                    >
                      Hide my name and photo on my ads
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <button
                    type="button"
                    onClick={handleUpdateClick}
                    className="btn btn-primary me-2 accountUpdateBTN"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                    id="cancel_account_info"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>


          )}
        </div>
      </div>
    </div>
    {<ProfilePicModal show={toggleValue?.profilePicModal} onHide={() => closeToggle("profilePicModal")}  />}
    </>
  )
}

export default BasicInfo
