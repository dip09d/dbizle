import useForm from "@/hoocks/useForm";
import React, { useState } from "react";

const VerificationDetails = ({ profileData, style }) => {
  const { formData, setFormData, handleChange, checkRequiredValidation, resetForm } = useForm({
    documents: profileData?.verificationDetails?.fields || [],
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleFileUpload = (index, file) => {
    if (!file) return;

    const newDocs = [...formData.documents];
    newDocs[index] = {
      ...newDocs[index],
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
    };
    setFormData({ ...formData, documents: newDocs });
  };

  const handleDocTypeChange = (index, value) => {
    const newDocs = [...formData.documents];
    newDocs[index].label = value;
    setFormData({ ...formData, documents: newDocs });
  };

  const handleAddDoc = () => {
    setFormData({
      ...formData,
      documents: [
        ...formData.documents,
        { label: "", fileName: "", fileUrl: "" },
      ],
    });
  };

  const handleDeleteDoc = (index) => {
    const updatedDocs = formData.documents.filter((_, i) => i !== index);
    setFormData({ ...formData, documents: updatedDocs });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const isValid = checkRequiredValidation([]);
    if (!isValid) return;
    console.log("✅ Updated Verification Data:", formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    resetForm();
    setIsEditing(false);
  };

  return (
    <div className={`dashboard-box mb-0 ${style.verification_details}`}>
      <div className="headline d-flex">
        <h4>Verification Details</h4>
        <a
          role="button"
          className="gray ico float-end edit_verification_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding">
          <div className="row">
            {formData.documents?.map((doc, i) => (
              <div className="col-xl-3 col-md-4 col-6" key={i}>
                <div className="submit-field">
                  <p className="small text-muted mb-2">{doc.label}</p>
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-break small"
                  >
                    {doc.fileName}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isEditing && (
        <div className="content with-padding">
          <form onSubmit={handleUpdate}>
            <div className="text-end mb-3">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={handleAddDoc}
              >
                + Add Doc
              </button>
            </div>

            {formData.documents?.map((doc, i) => (
              <div className="border mb-3 p-3 rounded" key={i}>
                <div className="row gx-3 align-items-center">
                  <div className="col-sm mb-3">
                    <select
                      className="form-select"
                      value={doc.label}
                      onChange={(e) =>
                        handleDocTypeChange(i, e.target.value)
                      }
                    >
                      <option value="">Select Document Type</option>
                      <option value="Government Issued ID">Government Issued ID</option>
                      <option value="Broker License Copy">Broker License Copy</option>
                      <option value="Business Registration Proof">
                        Business Registration Proof
                      </option>
                      <option value="Company Logo">Profile Picture / Company Logo</option>
                    </select>
                  </div>

                  <div className="col-sm-auto mb-3">
                    <label className="btn btn-outline-primary mb-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*,application/pdf,.doc,.docx"
                        hidden
                        onChange={(e) =>
                          handleFileUpload(i, e.target.files[0])
                        }
                      />
                    </label>
                  </div>

                  <div className="col-sm-auto mb-3">
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDeleteDoc(i)}
                    >
                      <i className="bi bi-trash-fill"></i>
                    </button>
                  </div>

                  {doc.fileName && (
                    <div className="col-12 mt-2">
                      <strong>{doc.label}:</strong>{" "}
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {doc.fileName}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}

            <button type="submit" className="btn btn-primary me-2">
              Update
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default VerificationDetails;
