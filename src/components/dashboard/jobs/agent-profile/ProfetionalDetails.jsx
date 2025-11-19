import useForm from "@/hoocks/useForm";
import React, { useState } from "react";
import Select from "react-select";

const specializationOptions = [
  { value: "1", label: "Residential" },
  { value: "2", label: "Commercial" },
  { value: "3", label: "Luxury Properties" },
  { value: "4", label: "Rentals" },
  { value: "5", label: "Land & Plots" },
];

const languageOptions = [
  { value: "english", label: "English" },
  { value: "bengali", label: "Bengali" },
  { value: "hindi", label: "Hindi" },
  { value: "tamil", label: "Tamil" },
  { value: "telugu", label: "Telugu" },
  { value: "marathi", label: "Marathi" },
  { value: "gujarati", label: "Gujarati" },
];

const ProfetionalDetails = ({ profileData, style }) => {
  const { formData, setFormData, handleChange, checkRequiredValidation, errors, reset } = useForm();
  const [isEditing, setIsEditing] = useState(false);

  const defaultValues = ["1", "5"];
  const defaultOptions = specializationOptions.filter(opt =>
    defaultValues.includes(opt.value)
  );

  const defaultLanguages = ["english", "bengali"];
  const defaultLanguageOptions = defaultLanguages.map(lang => ({
    value: lang.toLowerCase(),
    label: lang.charAt(0).toUpperCase() + lang.slice(1),
  }));

  const handleUpdate = () => {
    const isValidated = checkRequiredValidation([]);
    if (!isValidated) return;
    console.log("update function ran", formData);
  };

  const handleCancel = () => {
    setFormData(profileData?.profetionalDetails);
    setIsEditing(false);
  };

  const handleLanguageChange = (selectedLanguages) => {
    const languageValues = selectedLanguages ? selectedLanguages.map(lang => lang.value) : [];
    setFormData(prev => ({
      ...prev,
      languages: languageValues,
    }));
  };

  return (
    <div className={`dashboard-box ${style.professional_details}`}>
      <div className="headline d-flex">
        <h4>Professional Details</h4>
        <a
          role="button"
          className="gray ico float-end edit_professional_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm" id="professionalLoad">
              <div className="row -mb-3">
                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Specialization</p>
                    <p>{formData?.specialization}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Country</p>
                    <p>{formData?.prof_country}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Select State</p>
                    <p>{formData?.prof_state}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">City</p>
                    <p>{formData?.prof_city}</p>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">ZIP</p>
                    <p>{formData?.prof_zip}</p>
                  </div>
                </div>

                <div className="col-xl-12">
                  <div className="submit-field">
                    <p className="small text-muted mb-1">Language Spoken</p>
                    <p>{formData?.languages?.join(", ")}</p>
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
            <div className="col-sm" id="professionalLoadForm">
              <div className="row gx-3">
                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="form-floating mb-4 multi-select2">
                    <Select
                      isMulti
                      name="specialization"
                      options={specializationOptions}
                      defaultValue={defaultOptions}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          specialization: selected.map(s => s.value),
                        }))
                      }
                      classNamePrefix="select"
                      placeholder="Select specialization"
                    />
                    <label>Specialization</label>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="form-floating remove_arrow_select mb-4">
                    <select
                      name="prof_country"
                      className="form-select selectpicker"
                      value={formData?.prof_country}
                      onChange={handleChange}
                    >
                      <option value="">Select Country</option>
                      <option value="IN">India</option>
                      <option value="RW">Rwanda</option>
                      <option value="CH">Switzerland</option>
                      <option value="SY">Syria</option>
                      <option value="ARE">UAE</option>
                      <option value="uni">USA</option>
                    </select>
                    <label>Country</label>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="form-floating remove_arrow_select mb-4">
                    <select
                      name="prof_state"
                      className="form-select selectpicker"
                      value={formData?.prof_state}
                      onChange={handleChange}
                    >
                      <option value="">Select State</option>
                      <option value="3">Abu Dhabi</option>
                      <option value="6">Dubai</option>
                      <option value="5">Al Ain</option>
                      <option value="4">Ajman</option>
                      <option value="7">Fujairah</option>
                      <option value="8">Ras Al Khaimah</option>
                      <option value="9">Sharjah</option>
                      <option value="10">Umm Al Quwain</option>
                    </select>
                    <label>State</label>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className="form-control"
                      name="prof_city"
                      value={formData?.prof_city}
                      onChange={handleChange}
                    />
                    <label>City</label>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="prof_zip"
                      value={formData?.prof_zip}
                      onChange={handleChange}
                    />
                    <label>ZIP</label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating1 mb-4">
                    <label className="form-label d-block mb-2">Language Spoken</label>
                    <Select
                      isMulti
                      name="languages"
                      options={languageOptions}
                      defaultValue={defaultLanguageOptions}
                      onChange={handleLanguageChange}
                      classNamePrefix="select"
                      placeholder="Select languages..."
                    />
                  </div>
                </div>
              </div>

              <button
                className="btn btn-primary me-2 professionalUpdateBTN"
                onClick={handleUpdate}
              >
                Update
              </button>
              <a
                role="button"
                onClick={handleCancel}
                className="btn btn-secondary"
              >
                Cancel
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfetionalDetails;
