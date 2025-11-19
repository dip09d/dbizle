"use client";
import useForm from "@/hoocks/useForm";
import React, { useState } from "react";

const DocumentUpload = ({ profileData, style }) => {
  const { formData, setFormData, handleChange, errors } = useForm(profileData?.documents || []);
  const [isEditing, setIsEditing] = useState(false);

  const handleAddDoc = () => {
    const newDoc = {
      id: Date.now().toString(),
      docType: "",
      file: null,
    };
    setFormData((prev) => [...prev, newDoc]);
  };

  const handleRemoveDoc = (id) => {
    setFormData((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleDocTypeChange = (id, value) => {
    setFormData((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, docType: value } : doc
      )
    );
  };

  const handleFileChange = (id, file) => {
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    setFormData((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              file: {
                file_name: file.name,
                org_file_name: file.name,
                file_ext: file.name.split(".").pop(),
                file_url: fileUrl,
                upload_time: new Date().toISOString(),
                doc_type: doc.docType,
              },
            }
          : doc
      )
    );
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    console.log("Submitting documents:", formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData(profileData?.documents || []);
  };

  return (
    <div className={`dashboard-box ${style.document_upload}`}>
      <div className="headline d-flex">
        <h4>Document Uploads</h4>
        <a
          role="button"
          className="gray ico float-end edit_cardealer_documents_info"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="bi bi-pencil-fill"></i>
        </a>
      </div>

      {!isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm" id="cardealerDocumentsLoad">
              <div className="row gx-3 -mb-3">
                {formData.map((doc) => (
                  <div key={doc.id} className="col-xl-3 col-md-4 col-6">
                    <div className="submit-field">
                      <p className="small text-muted mb-2">
                        {doc.docType === "dealer_license"
                          ? "Dealership License / Permit"
                          : doc.docType === "reg_certificate"
                          ? "Registration Certificate"
                          : doc.docType === "address_proof"
                          ? "Address Proof of Business"
                          : "Document"}
                      </p>
                      {doc.file?.file_ext === "pdf" ? (
                        <a
                          href={doc.file.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-break small"
                        >
                          {doc.file.org_file_name}
                        </a>
                      ) : (
                        <img
                          src={doc.file?.file_url}
                          alt={doc.docType}
                          className="img-thumbnail"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditing && (
        <div className="content with-padding">
          <div className="row">
            <div className="col-sm">
              <form
                id="cardealerDocumentsinfoform"
                className="form-horizontal"
                onSubmit={handleUpdate}
              >
                <input type="hidden" name="formtype" value="verification_details" />

                <div className="row gx-3" id="upload_wrapper">
                  <div className="text-end mb-3">
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={handleAddDoc}
                    >
                      + Add Doc
                    </button>
                  </div>

                  {formData.map((doc) => (
                    <div key={doc.id} className="border mb-3 p-3 rounded">
                      <div className="row gx-3 -mb-3 align-items-center">
                        <div className="col-sm mb-3">
                          <select
                            className="form-select"
                            value={doc.docType}
                            onChange={(e) =>
                              handleDocTypeChange(doc.id, e.target.value)
                            }
                          >
                            <option value="">Select Document Type</option>
                            <option value="reg_certificate">
                              Registration Certificate
                            </option>
                            <option value="dealer_license">
                              Dealership License / Permit
                            </option>
                            <option value="address_proof">
                              Address Proof of Business
                            </option>
                            <option value="delership_logo">
                              Dealership Logo
                            </option>
                          </select>
                        </div>

                        <div className="col-sm-auto mb-3">
                          <label className="btn btn-outline-primary mb-0">
                            Choose File
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              style={{ display: "none" }}
                              onChange={(e) =>
                                handleFileChange(doc.id, e.target.files[0])
                              }
                            />
                          </label>
                        </div>

                        <div className="col-sm-auto mb-3">
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => handleRemoveDoc(doc.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>

                        {doc.file && (
                          <div className="col-12 mb-3">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                              <strong>
                                {doc.docType
                                  ? `${doc.docType.replace("_", " ").toUpperCase()}:`
                                  : "File:"}
                              </strong>
                              {doc.file.file_ext === "pdf" ? (
                                <a
                                  href={doc.file.file_url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  {doc.file.org_file_name}
                                </a>
                              ) : (
                                <img
                                  src={doc.file.file_url}
                                  alt={doc.docType}
                                  width={100}
                                  height={100}
                                  className="img-thumbnail"
                                />
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button type="submit" className="btn btn-primary me-2">
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;
