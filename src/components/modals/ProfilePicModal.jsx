import { useToast } from "@/context/toastContext/toastContext";
import { callApi } from "@/utils/callApi";
import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ProfilePicModal = ({ show, onHide, onFillUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/gif"];
    if (!validTypes.includes(file.type)) {
      setError("Invalid file type. Only gif, jpg, png, jpeg are allowed.");
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("File size exceeds 2 MB limit.");
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    try {
        const res = await callApi({
            api: '/upload-file',
            method: "POST",
            data: {
                file: selectedFile
            }
        })
        if(res && res?.status == 1) {
            // onFillUploadSuccess(res?.data);
            console.log("res data", res?.data);
        } else {
            showToast(res?.message || "Something Went wrong", false);
        }
    } catch (error) {
        showToast(error?.message, false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setError("Please select an image before saving.");
      return;
    }

    console.log("Uploading file:", selectedFile);
    if (onFillUploadSuccess) onFillUploadSuccess(selectedFile);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <div className="modal-content mycustom-modal">
        <Form
          className="avatar-form"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <input type="hidden" value="logo" id="formtype" name="formtype" />

          <div className="modal-header">
            <Button variant="dark" className="pull-left" onClick={onHide}>
              Cancel
            </Button>
            <h4 className="modal-title m-auto">Change Avatar</h4>
            <Button variant="success" className="pull-right" type="submit">
              Save
            </Button>
          </div>

          <div className="modal-body">
            <div className="avatar-body">
              <div className="avatar-upload mb-3">
                <Form.Label htmlFor="avatarInput">Profile Picture</Form.Label>
                <div className="uploadButton">
                  <Form.Control
                    type="file"
                    id="avatarInput"
                    name="avatar_file"
                    className="uploadButton-input avatar-input"
                    onChange={handleFileChange}
                  />
                  <label
                    htmlFor="avatarInput"
                    className="uploadButton-button ripple-effect"
                  >
                    Upload Files
                  </label>
                  <span className="uploadButton-file-name">
                    Maximum file size: 2 MB
                  </span>
                </div>
              </div>

              {error && <p className="text-danger mb-2">{error}</p>}
              {!error && (
                <p className="green-text mb-2">
                  File must be gif, jpg, png, jpeg.
                </p>
              )}
            </div>

            <div className="row">
              <div className="col-md-9">
                <div className="avatar-crop-wrapper border rounded p-3 d-flex align-items-center justify-content-center">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="img-fluid rounded"
                      style={{ maxHeight: "300px" }}
                    />
                  ) : (
                    <span className="text-muted">No image selected</span>
                  )}
                </div>
              </div>
              <div className="col-md-3">
                <div className="avatar-preview preview-lg mb-3">
                  <img
                    src={
                      preview ||
                      "https://beta.dbizle.com/userupload/member_logo/0a5fdfbdf22f5715ff090bfad29f9ef0.png"
                    }
                    alt="Large Preview"
                    className="img-fluid rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default ProfilePicModal;
