import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'

const Resume = ({ profileData , style}) => {
  const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.resume)
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = () => {
    const isValidated = checkRequiredValidation([]);
    if (!isValidated) return;
    console.log("form data", formData);
  }

  const handleCancel = () => {
    setFormData(profileData?.resume);
    setIsEditing(false);
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validation
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    if (!allowedTypes.includes(file.type)) {
      alert('Invalid file type. Only PDF and DOC files are allowed.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size exceeds 5MB limit.')
      return
    }

    // Prepare FormData
    const data = new FormData()
    data.append('file', file)

    try {
      // Upload to your backend API
      const response = await fetch('https://beta.dbizle.com/upload_resume', {
        method: 'POST',
        body: data,
      })

      const result = await response.json()

      if (result.success) {
        // ✅ Update local state after upload success
        setFormData((prev) => ({
          ...prev,
          fileName: result.file_name || file.name,
          fileUrl: result.file_url,
        }))
      } else {
        alert('Upload failed. Please try again.')
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Something went wrong while uploading the file.')
    }
  }


  return (
    <div className={`dashboard-box ${style.resume}`}>
      <div className="headline d-flex">
        <h4>Resume</h4>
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
          id="resume_info_wrapper"
        >
          <div className="submit-field">
            <p className="small text-muted mb-1">Your CV</p>
            <p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://beta.dbizle.com/userupload/resume/dc77f31347fa07322832d4a7ff543ad5.pdf"
              >
                <img
                  src="https://beta.dbizle.com/themes/default/assets/images/doc.png"
                  alt="CV"
                  className="me-2"
                  height="48"
                  width="35"
                />
                sample.pdf
              </a>
            </p>
          </div>

          <div className="submit-field">
            <p className="small text-muted mb-1">CV Summary</p>
            <p>something went wrong</p>
          </div>
        </div>
      )}
      {isEditing && (
        <div className="content with-padding" id="resume_info_wrapper">
          <form id="resume_info_form">
            <div className="upload-area mb-4">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                id="upload1"
                style={{ display: "none" }}
              />
              <i className="ri-upload-2-line fs-4"></i>
              <label
                htmlFor="upload1"
                className="btn btn-primary-light btn-sm z-1 mb-2"
              >
                Upload CV
              </label>
              <p>Only pdf and doc files are allowed</p>
            </div>
            {formData && (
              <div id="uploaded_files" className="mb-3">
                <div className="uploaded_wrapper row mb-3 align-items-center">
                  <div className="col-sm-6">
                    <a
                      href={formData?.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-filetype-pdf fs-2"></i> {formData?.fileName}
                    </a>
                  </div>
                  <div className="col-sm-6 text-end">
                    <button type="button" className="btn btn-sm btn-danger">
                      <i className="bi bi-trash-fill"></i>
                    </button>
                  </div>
                </div>

                <div className="uploaded_wrapper row mb-3 align-items-center">
                  <div className="col-sm-6">
                    <img
                      src="https://beta.dbizle.com/userupload/agent-veri-doc/coverletter.png"
                      alt="coverletter.png"
                      className="img-thumbnail"
                      height={64}
                      width={64}
                      onChange={handleFileUpload}
                    />
                  </div>
                  <div className="col-sm-6 text-end">
                    <button type="button" className="btn btn-sm btn-danger">
                      <i className="bi bi-trash-fill"></i>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="form-floating mb-4">
              <textarea
                rows={4}
                className="form-control"
                placeholder="Write your summary"
                name="cv_summary"
                style={{ minHeight: "100px" }}
                defaultValue="something went wrong"
              ></textarea>
              <label>Your CV Summary</label>
            </div>

            <button className="btn btn-primary me-2" type="submit" onClick={handleUpdate}>
              Update
            </button>
            <a className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </a>
          </form>
        </div>
      )}

      <div
        className="content with-padding"
        id=""
        style={{ display: "none" }}
      ></div>
    </div>
  )
}

export default Resume
