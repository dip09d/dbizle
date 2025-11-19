import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'

const CareerEmployment = ({ profileData ,style}) => {
  const { formData, setFormData, handleChange, resetForm, errors, checkRequiredValidation } = useForm(profileData?.career_employment)
  const [isEditing, setIsEditing] = useState(false);

  const optionsList = {
    employment: [
      { val: "", name: "Select" },
      { val: "1", name: "Employed" },
      { val: "2", name: "Unemployed" },
      { val: "4", name: "Student" }
    ],
    country: [
      { val: "", name: "-Select-" },
      { val: "IN", name: "India" },
      { val: "RW", name: "Rwanda" },
      { val: "CH", name: "Switzerland" },
      { val: "SY", name: "Syria" },
      { val: "ARE", name: "UAE" },
      { val: "uni", name: "USA" },
    ],
    positions: [
      { val: "", name: "-Select-" },
      { val: "1", name: "Account Executive" },
      { val: "2", name: "Account Manager" },
      { val: "3", name: "Account Maintainer" },
      { val: "4", name: "Net Developer" },
    ],
    salaries: [
      { val: "", name: "-Select-" },
      { val: "1", name: "0-2999" },
      { val: "2", name: "3000-5999" },
      { val: "3", name: "6000-8999" },
    ],
    employmentType: [
      { val: "", name: "-Select-" },
      { val: "1", name: "Full Time" },
      { val: "2", name: "Part Time" },
      { val: "3", name: "Contract" },
      { val: "4", name: "Temporary" },
    ],
    duration: [
      { val: "", name: "-Select-" },
      { val: "1", name: "1 Week" },
      { val: "2", name: "2 Week" },
      { val: "3", name: "3 Week" },
      { val: "4", name: "1 Month" },
      { val: "5", name: "2 Month" },
    ],
    visaStatus: [
      { val: "", name: "-Select-" },
      { val: "1", name: "Business" },
      { val: "2", name: "Employment" },
      { val: "3", name: "Residence" },
    ]

  }

    const handleUpdateClick = async () => {
    const isValidated = checkRequiredValidation(["member_current_location",
                                                  "member_current_position", 
                                                  "member_current_company", 
                                                  "member_industry", 
                                                  "member_yrs_of_exp",
                                                  "member_current_salary",
                                                  "member_salary_expectation",
                                                  "member_commitment",
                                                  "member_notice_period",
                                                  "member_visa_status",
                                                  ]);
    if(!isValidated) return;
    console.log("formData", formData)
  }

  const handleCancel = () => {
    setFormData(profileData?.career_employment);
    setIsEditing(false);
  }
  return (
    <div className={`dashboard-box ${style.carrer_info}`}>
      <div className="headline d-flex">
        <h4>Career &amp; Employment Details</h4>
        <a
          role="button"
          className="gray ripple-effect ico float-end edit_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div
          className="content with-padding"
          id="professional_info_wrapper"
        >
          <div className="row -mb-3">
            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Current Employment Status</p>
                <p>{formData?.member_employment_stat}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Current Location</p>
                <p>{formData?.member_current_location}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Current Position</p>
                <p>{formData?.member_current_position}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Current Company</p>
                <p>{formData?.member_current_company}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Industry</p>
                <p>{formData?.member_industry}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Years of Experience</p>
                <p>{formData?.member_yrs_of_exp}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Current Salary</p>
                <p>{formData?.member_current_salary}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Salary Expectations</p>
                <p>{formData?.member_salary_expectation}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Commitment</p>
                <p>{formData?.member_commitment}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Notice Period</p>
                <p>{formData?.member_notice_period}</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="submit-field">
                <p className="small text-muted mb-1">Visa Status</p>
                <p>{formData?.member_visa_status}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditing && (
        <div className='content with-padding'>
          <div className='row gx-3'>
            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_employment_stat ? 'is-invalid' : ''}`}
                  name="member_employement_stat"
                  value={formData?.member_employment_stat}
                  onChange={handleChange}
                >
                  {optionsList?.employment?.map((item, i) => {
                    return <option value={item?.val} key={`${item.val}_${i}`}>{item.name}</option>
                  })}
                </select>
                <label>Current Employment Status</label>
                {errors?.member_employment_stat && (
                  <div className='invalid-feedback'></div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_current_location ? 'is-invalid' : ''}`}
                  name="member_current_location"
                  value={formData?.member_current_location}
                  onChange={handleChange}
                >
                  {optionsList?.country?.map((item, i) => {
                    return <option value={item?.val} key={`${item.val}_${i}`}>{item.name}</option>
                  })}
                </select>
                <label>Current Location</label>
                {errors?.member_current_location && (
                  <div className='invalid-feedback'></div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_current_position ? 'is-invalid' : ''}`}
                  name="member_current_position"
                  value={formData?.member_current_position || "2"}
                  onChange={handleChange}
                >
                  {optionsList?.positions?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label htmlFor="member_current_position">Current Position</label>
                {errors?.member_current_position && (
                  <div className="invalid-feedback">{errors.member_current_position}</div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className={`form-control ${errors?.member_current_company ? 'is-invalid' : ''}`}
                  name="member_current_company"
                  value={formData?.member_current_company}
                  onChange={handleChange}
                />
                <label htmlFor="member_current_company">Current Company</label>
                {errors?.member_current_company && (
                  <div className="invalid-feedback">{errors.member_current_company}</div>
                )}
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className={`form-control ${errors?.member_industry ? 'is-invalid' : ''}`}
                  name="member_industry"
                  value={formData?.member_industry}
                  onChange={handleChange}
                />
                <label htmlFor="member_industry">Industry</label>
                {errors?.member_industry && (
                  <div className="invalid-feedback">{errors.member_industry}</div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_yrs_of_exp ? 'is-invalid' : ''}`}
                  name="member_yrs_of_exp"
                  value={formData?.member_professional?.member_yrs_of_exp || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {[...Array(35)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
                <label>Years Of Experience</label>
                {errors?.member_yrs_of_exp && (
                  <div className="invalid-feedback">{errors.member_yrs_of_exp}</div>
                )}
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_current_salary ? 'is-invalid' : ''}`}
                  name="member_current_salary"
                  value={formData?.member_professional?.member_current_salary || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {optionsList?.salaries?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label>Current Salary</label>
                {errors?.member_current_salary && (
                  <div className="invalid-feedback">{errors.member_current_salary}</div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_salary_expectation ? 'is-invalid' : ''}`}
                  name="member_salary_expectation"
                  value={formData?.member_professional?.member_salary_expectation || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {optionsList?.salaries?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label>Salary Expectations</label>
                {errors?.member_salary_expectation && (
                  <div className="invalid-feedback">{errors.member_salary_expectation}</div>
                )}
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_commitment ? 'is-invalid' : ''}`}
                  name="member_commitment"
                  value={formData?.member_professional?.member_commitment || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {optionsList?.employmentType?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label>Commitment</label>
                {errors?.member_commitment && (
                  <div className="invalid-feedback">{errors.member_commitment}</div>
                )}
              </div>
            </div>


            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_notice_period ? 'is-invalid' : ''}`}
                  name="member_notice_period"
                  value={formData?.member_professional?.member_notice_period || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {optionsList?.duration?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label>Notice Period</label>
                {errors?.member_notice_period && (
                  <div className="invalid-feedback">{errors.member_notice_period}</div>
                )}
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="form-floating mb-4">
                <select
                  className={`form-select ${errors?.member_visa_status ? 'is-invalid' : ''}`}
                  name="member_visa_status"
                  value={formData?.member_professional?.member_visa_status || ''}
                  onChange={handleChange}
                >
                  <option value="">-Select-</option>
                  {optionsList?.visaStatus?.map((item, i) => (
                    <option value={item?.val} key={`${item.val}_${i}`}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <label>Visa Status</label>
                {errors?.member_visa_status && (
                  <div className="invalid-feedback">{errors.member_visa_status}</div>
                )}
              </div>
            </div>



          </div>
          <button className="btn btn-primary me-2" onClick={handleUpdateClick}>Update</button>
          <a role="button" class="btn btn-secondary" onClick={handleCancel}>Cancel </a>
        </div>
      )}

      <div className="content with-padding" id="" style={{ display: "none" }}></div>
    </div>
  )
}

export default CareerEmployment
