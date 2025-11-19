import useForm from "@/hoocks/useForm";
import React, { useState } from "react";

const WorkExperience = ({ profileData, style }) => {
  const initialData = profileData?.work || [];
  const { formData, setFormData, checkRequiredValidation } = useForm(initialData);
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (index, field, value) => {
    const updated = [...formData];
    updated[index][field] = value;
    setFormData(updated);
  };

  const handleAddExperience = () => {
    setFormData([
      ...formData,
      {
        experience: "",
        experienceYears: "",
        company: "",
        responsibility: "",
        achievements: "",
        startDate: "",
        endDate: "",
        location: ["", "", ""],
      },
    ]);
  };

  const handleRemoveExperience = (index) => {
    const updated = formData.filter((_, i) => i !== index);
    setFormData(updated);
  };

  const handleUpdateClick = () => {
    const isValidated = checkRequiredValidation([
      "experience",
      "experienceYears",
      "company",
    ]);
    if (!isValidated) return;
    console.log("Updated Work Experience Data:", formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(initialData);
    setIsEditing(false);
  };

  return (
    <div className={`dashboard-box ${style.work_experience}`}>
      <div className="headline d-flex">
        <h4>Work Experience</h4>
        <a
          role="button"
          className="gray ripple-effect ico float-end edit_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding" id="industry_info_wrapper">
          <div className="table-responsive">
            <table className="table table-sm mb-0">
              <thead>
                <tr>
                  <th>Experience</th>
                  <th>Company Name</th>
                  <th>Key Responsibility</th>
                  <th>Achievements</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {formData.map((item, index) => (
                  <tr key={index}>
                    <td>
                      {item.experience}
                      <p>({item.experienceYears})</p>
                    </td>
                    <td>{item.company}</td>
                    <td>{item.responsibility}</td>
                    <td>{item.achievements}</td>
                    <td>{item.startDate}</td>
                    <td>{item.endDate}</td>
                    <td>
                      {item.location?.join(", ") || ""}
                    </td>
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
            {formData.map((item, index) => (
              <fieldset className="fieldset-group-form" key={index}>
                <div className="row gx-3 -mb-3">
                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Experience Type"
                        value={item.experience}
                        onChange={(e) =>
                          handleInputChange(index, "experience", e.target.value)
                        }
                      />
                      <label>Experience</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <select
                        className="form-select"
                        value={item.experienceYears}
                        onChange={(e) =>
                          handleInputChange(index, "experienceYears", e.target.value)
                        }
                      >
                        <option value="">Select Years</option>
                        <option value="0-1 Years">0-1 Years</option>
                        <option value="1-2 Years">1-2 Years</option>
                        <option value="2-5 Years">2-5 Years</option>
                        <option value="5-10 Years">5-10 Years</option>
                        <option value="10-15 Years">10-15 Years</option>
                        <option value="15+ Years">15+ Years</option>
                      </select>
                      <label>Experience Years</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Company Name"
                        value={item.company}
                        onChange={(e) =>
                          handleInputChange(index, "company", e.target.value)
                        }
                      />
                      <label>Company Name</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Responsibility"
                        value={item.responsibility}
                        onChange={(e) =>
                          handleInputChange(index, "responsibility", e.target.value)
                        }
                      />
                      <label>Key Responsibility</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Achievements"
                        value={item.achievements}
                        onChange={(e) =>
                          handleInputChange(index, "achievements", e.target.value)
                        }
                      />
                      <label>Achievements</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Start Date"
                        value={item.startDate}
                        onChange={(e) =>
                          handleInputChange(index, "startDate", e.target.value)
                        }
                      />
                      <label>Start Date</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="End Date"
                        value={item.endDate}
                        onChange={(e) =>
                          handleInputChange(index, "endDate", e.target.value)
                        }
                      />
                      <label>End Date</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Country"
                        value={item.location[0] || ""}
                        onChange={(e) => {
                          const newLoc = [...item.location];
                          newLoc[0] = e.target.value;
                          handleInputChange(index, "location", newLoc);
                        }}
                      />
                      <label>Country</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="State"
                        value={item.location[1] || ""}
                        onChange={(e) => {
                          const newLoc = [...item.location];
                          newLoc[1] = e.target.value;
                          handleInputChange(index, "location", newLoc);
                        }}
                      />
                      <label>State</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="City"
                        value={item.location[2] || ""}
                        onChange={(e) => {
                          const newLoc = [...item.location];
                          newLoc[2] = e.target.value;
                          handleInputChange(index, "location", newLoc);
                        }}
                      />
                      <label>City</label>
                    </div>
                  </div>

                  <div className="col-md-3 col-sm-4">
                    <div className="form-floating mb-4">
                      <input
                        type="file"
                        className="form-control"
                        onChange={(e) =>
                          handleInputChange(index, "file", e.target.files?.[0] || null)
                        }
                      />
                      <label>Upload Document</label>
                    </div>
                  </div>

                  <div className="col-sm-auto col-12">
                    <div className="d-grid mb-3">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm mt-md-2"
                        onClick={() => handleRemoveExperience(index)}
                      >
                        <i className="bi bi-trash-fill fs-5"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </fieldset>
            ))}

            <div className="mb-3">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={handleAddExperience}
              >
                <i className="bi bi-plus fs-4"></i> Add Industry
              </button>
            </div>
          

          <button
            className="btn btn-primary me-2 skillsUpdateBTN"
            onClick={handleUpdateClick}
          >
            Update
          </button>
          <a role="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </a>
          </div>
        </>
      )}
    </div>
  );
};

export default WorkExperience;
