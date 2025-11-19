import React, { useState } from 'react';
import useForm from '@/hoocks/useForm';

const countryOptions = [
  { val: 'IN', name: 'India' },
  { val: 'RW', name: 'Rwanda' },
  { val: 'CH', name: 'Switzerland' },
  { val: 'SY', name: 'Syria' },
  { val: 'ARE', name: 'UAE' },
  { val: 'uni', name: 'USA' },
];

const Education = ({ profileData, style }) => {
  const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm({
    education: profileData?.education || [
      { country: 'ARE', university: 'University of Delhi', degree: 'Graduate', startYear: '2000', endYear: '2002' },
    ],
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleAddEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { country: '', university: '', degree: '', startYear: '', endYear: '' },
      ],
    }));
  };


  const handleValueChange = (value, name, i) => {
    const edArr = formData?.education?.map((ed, index) => {
      if (index == i) {
        return { ...ed, [name]: value }
      } else {
        return ed
      }
    })
    setFormData(prev => {
      return {
        ...prev,
        education: edArr
      }
    })
  }

  const handleRemoveEducation = (index) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const handleUpdate = () => {
    const isValid = checkRequiredValidation(['education']);
    if (!isValid) return;
    console.log('Updated Education:', formData.education);
  };

  return (
    <div className={`dashboard-box ${style.education_info}`}>
      <div className="headline d-flex">
        <h4>Education</h4>
        <a
          role="button"
          className="gray ripple-effect ico float-end edit_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding">
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th>Country</th>
                  <th>University/College Name</th>
                  <th>Degree</th>
                  <th>Start Year</th>
                  <th className="text-end">End Year</th>
                </tr>
              </thead>
              <tbody>
                {formData?.education?.length > 0 && formData?.education?.map((edu, i) => (
                  <tr key={i}>
                    <td>{countryOptions.find(c => c.val === edu.country)?.name || ''}</td>
                    <td>{edu.university}</td>
                    <td>{edu.degree}</td>
                    <td>{edu.startYear}</td>
                    <td className="text-end">{edu.endYear}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isEditing && (
        <>
          <div className="content with-padding">
            {formData.education?.length > 0 && formData.education.map((edu, index) => (
              <fieldset className='fieldset-group-form'>
                <div className="row gx-3 mb-3" key={index}>
                  <div className="col-md-3 col-sm-6">
                    <div className="form-floating mb-4">
                      <select
                        className="form-select"
                        name={`country`}
                        value={edu.country}
                        onChange={(e) =>
                          handleValueChange(e.target.value, `country`, index)
                        }
                      >
                        <option value="">-Select-</option>
                        {countryOptions.map((opt) => (
                          <option value={opt.val} key={opt.val}>
                            {opt.name}
                          </option>
                        ))}
                      </select>
                      <label>Country</label>
                      {errors?.education?.[index]?.country && (
                        <span className="text-danger">{errors.education[index].country}</span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-6">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        name={`university`}
                        value={edu.university}
                        onChange={(e) =>
                          // handleChange('education', index, 'university', e.target.value)
                          handleValueChange(e.target.value, `university`, index)
                        }
                      />
                      <label>University/College Name</label>
                      {errors?.education?.[index]?.university && (
                        <span className="text-danger">{errors.education[index].university}</span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-2 col-sm-6">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        name={`degree`}
                        value={edu.degree}
                        onChange={(e) =>
                          // handleChange('education', index, 'degree', e.target.value)
                          handleValueChange(e.target.value, `degree`, index)
                        }
                      />
                      <label>Degree</label>
                      {errors?.education?.[index]?.degree && (
                        <span className="text-danger">{errors.education[index].degree}</span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-2 col-6">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        name={`startYear`}
                        value={edu.startYear}
                        onChange={(e) =>
                          // handleChange('education', index, 'startYear', e.target.value)
                          handleValueChange(e.target.value, `startYear`, index)
                        }
                      />
                      <label>Start Year</label>
                      {errors?.education?.[index]?.startYear && (
                        <span className="text-danger">{errors.education[index].startYear}</span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-2 col-6">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        name={`endYear`}
                        value={edu.endYear}
                        onChange={(e) =>
                          // handleChange('education', index, 'endYear', e.target.value)
                          handleValueChange(e.target.value, `endYear`, index)
                        }
                      />
                      <label>End Year</label>
                      {errors?.education?.[index]?.endYear && (
                        <span className="text-danger">{errors.education[index].endYear}</span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-auto col-sm-6 d-flex align-items-center">
                    <button
                      type="button"
                      className="btn btn-danger mt-1"
                      onClick={() => handleRemoveEducation(index)}
                    >
                      <i className="ri-delete-bin-fill fs-5"></i>
                    </button>
                  </div>
                </div>
              </fieldset>
            ))}

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm mb-3"
              onClick={handleAddEducation}
            >
              <i className="ri-add-line fs-4"></i> Add Education
            </button>
          </div>
          <button className="btn btn-primary me-2" onClick={handleUpdate}>
            Update
          </button>
          <a role="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </a>
        </>
      )}

    </div>
  );
};

export default Education;
