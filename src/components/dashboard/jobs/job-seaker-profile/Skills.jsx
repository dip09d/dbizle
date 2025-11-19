import React, { useState } from 'react';
import useForm from '@/hoocks/useForm';
import Select from "react-select"

const dummyOptions = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' },
  ];

const Skills = ({ profileData,style }) => {
  const { formData, setFormData, handleChange, resetForm, errors, checkRequiredValidation } = useForm(profileData?.skills);
  const [isEditing, setIsEditing] = useState(false);


  const handleSelectValueChange = (data) => {
    setFormData(prev => {
      return {
        ...prev,
        skills: data
      }
    })
  }

  const handleUpdateClick = async () => {
    const isValidated = checkRequiredValidation(["skills"]);
    if (!isValidated) return;
    console.log("formData", formData)
  }

  const handleCancel = () => {
    setFormData(profileData?.career_employment);
    setIsEditing(false);
  }

  const options = formData?.skills_list ? formData.skills_list : [...dummyOptions];

  return (
    <div className={`dashboard-box ${style.skill_info}`}>
      <div className="headline d-flex">
        <h4>Skill Details</h4>
        <a
          href="javascript:void(0)"
          className="gray ico float-end edit_skills_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      <div className="content with-padding">
        <div className="row">
          {!isEditing && (
            <div className="col-sm" id="skillsLoad">
              <div className="row -mb-3">
                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Skills</p>
                    <p>java, python, Php</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isEditing && (
            <div className="col-sm">
              <div className='form-floating1 mb-4'>
                <label className="form-label d-block">Skills</label>
                <Select
                  value={formData?.selectedOption}
                  onChange={handleSelectValueChange}
                  options={options}
                  isMulti
                />
              </div>
              <button className="btn btn-primary me-2 skillsUpdateBTN" onClick={handleUpdateClick}>Update</button>
        <a role="button" className="btn btn-secondary" onClick={handleCancel}>Cancel </a>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default Skills
