import useForm from '@/hoocks/useForm'
import React, { useRef, useState } from 'react'




const Certificate = ({ profileData, style }) => {
    const { formData, setFormData, handleChange, checkRequiredValidation, errors } = useForm(profileData?.certificate);
    const [isEditing, setIsEditing] = useState(false);
    const fileRef = useRef();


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

    const handleUpdate = () => {
        console.log("update", formData)
    }

    const handleCancel = () => {
        setFormData(profileData?.certificate);
    }

    const handleFileUpload = async (e, index) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        if (!allowedTypes.includes(file.type)) {
            alert("Invalid file type. Please upload jpg, png, pdf, or doc files.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("File size exceeds 5MB limit.");
            return;
        }

        const data = new FormData();
        data.append("file", file);

        try {
            const response = await fetch("https://beta.dbizle.com/upload_certificate", {
                method: "POST",
                body: data,
            });

            const result = await response.json();

            if (result.success) {
                const updatedCertificates = [...formData.certificate];
                updatedCertificates[index].file = result.file_name; // returned from backend
                updatedCertificates[index].fileUrl = result.file_url; // full URL from backend
                setFormData({ ...formData, certificate: updatedCertificates });

                console.log("Uploaded:", result);
            } else {
                alert("Upload failed. Please try again.");
            }
        } catch (error) {
            console.error("Upload error:", error);
            alert("Something went wrong while uploading.");
        }
    }
    return (
        <div className={`dashboard-box ${style.certificate}`}>
            <div className="headline d-flex">
                <h4>Certificate</h4>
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
                    id="certificate_info_wrapper"
                >
                    <div className="table-responsive">
                        <table className="table mb-0">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Issuing Authority</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th className="text-end">Certificate</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Data science</td>
                                    <td>Authority1</td>
                                    <td>1st Jan 2003</td>
                                    <td>16th Jun 2004</td>
                                    <td className="text-end">
                                        <a
                                            href="https://beta.dbizle.com/userupload/agent-veri-doc/4ad491afdcea3ad778f8f908cbb45032.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="View PDF"
                                        >
                                            <i className="bi bi-file-text"></i>
                                        </a>
                                    </td>
                                </tr>

                                <tr>
                                    <td>Data analytics</td>
                                    <td>Authority2</td>
                                    <td>12th Jan 2025</td>
                                    <td>13th Apr 2025</td>
                                    <td className="text-end">
                                        <a
                                            href="https://beta.dbizle.com/userupload/agent-veri-doc/78fafd717717ba124fec8f8096c98bc6.png"
                                            download
                                            title="Download Image"
                                        >
                                            <i className="bi bi-cloud-download"></i>
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {isEditing && (
                <div className="content with-padding" id="certificate_info_wrapper">
                    <form id="certificate_info_form">
                        {formData?.map((cert, i) => (
                            <fieldset className="fieldset-group-form" key={cert.id}>
                                <div className="row gx-3 mb-3" id={`row_${cert.id}`}>
                                    <div className="col-md col-12">
                                        <div className="form-floating mb-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                name={`name`}
                                                value={cert?.name}
                                                onChange={(e) => {
                                                    handleValueChange(e.target?.value, 'name', i)
                                                }}
                                            />
                                            <label>Name</label>
                                        </div>
                                    </div>

                                    <div className="col-md col-12">
                                        <div className="form-floating mb-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                name={`authority`}
                                                value={cert?.authority}
                                                onChange={(e) => {
                                                    handleValueChange(e.target?.value, 'authority', i)
                                                }}
                                            />
                                            <label>Issuing Authority</label>
                                        </div>
                                    </div>

                                    <div className="col-md col-6">
                                        <div className="form-floating mb-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                name={`start_date`}
                                                value={cert?.start_date}
                                                onChange={(e) => {
                                                    handleValueChange(e.target?.value, 'start_date', i)
                                                }}
                                            />
                                            <label>Start Date</label>
                                        </div>
                                    </div>

                                    <div className="col-md col-6">
                                        <div className="form-floating mb-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                name={`end_date`}
                                                value={cert?.end_date}
                                                onChange={(e) => {
                                                    handleValueChange(e.target?.value, 'end_date', i)
                                                }}
                                            />
                                            <label>End Date</label>
                                        </div>
                                    </div>

                                    <div className="col-md col-sm-6">
                                        <div>
                                            <button
                                                type="button"
                                                className="btn btn-outline-primary choose-btn btn-block btn-lg"
                                                onClick={() => fileRef?.current?.click()}
                                            >
                                                Choose File
                                            </button>
                                            <input
                                                type="file"
                                                accept="image/*,application/pdf,.doc,.docx"
                                                onChange={handleFileUpload}
                                                style={{ display: "none" }}
                                            />
                                        </div>
                                        <input
                                            type="hidden"
                                            name={`certificate_file[${cert.id}]`}
                                            value={cert.file}
                                        />
                                        <div className="mt-2" id={`preview_wrapper_${cert.id}`}>
                                            {cert.file.endsWith(".pdf") ? (
                                                <a
                                                    href={cert.fileUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-break"
                                                >
                                                    <i className="ri-file-pdf-2-fill fs-1"></i>
                                                </a>
                                            ) : (
                                                <img
                                                    src={cert.fileUrl}
                                                    alt={cert.name}
                                                    className="img-thumbnail"
                                                    height="64"
                                                    width="64"
                                                />
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-md-auto">
                                        <button type="button" className="btn btn-danger mt-1">
                                            <i className="bi bi-trash-fill fs-5"></i>
                                        </button>
                                    </div>
                                </div>
                            </fieldset>
                        ))}

                        <div className="mb-3">
                            <button type="button" className="btn btn-outline-secondary btn-sm">
                                <i className="bi bi-plus fs-4"></i> Add Certificate
                            </button>
                        </div>

                        <button className="btn btn-primary me-2" type="submit" onClick={handleUpdate}>
                            Update
                        </button>
                        <a role="button" className="btn btn-secondary" onClick={handleCancel}>
                            Cancel
                        </a>
                    </form>
                </div>
            )}

            <div
                className="content with-padding padding-bottom-0"
                id=""
                style={{ display: "none" }}
            ></div>
        </div>
    )
}

export default Certificate
