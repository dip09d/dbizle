"use client";
import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic';
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import MapField from '../post-ads/MapField';
import { callApi } from '@/utils/callApi';
import SearchSelect from '../reusable/SearchSelect';
import useForm from '@/hoocks/useForm';
import { useToast } from '@/context/toastContext/toastContext';
import { useRouter } from 'next/navigation';

const ProjectEditForm = ({ id, editData }) => {
    const router = useRouter();
    const [editDataFiled, setEditDataField] = useState(editData);
    const { showToast } = useToast();
    const { formData, setFormData, handleChange: handleStaticFieldChange, checkRequiredValidation, errors: errorData, resetForm } = useForm({});
    const photoRef = useRef();

    const currencyList = editDataFiled?.all_currency?.map((cur) => ({ item_key: cur?.currency_code, item_id: cur?.currency_code, item_name: cur?.currency_code }))


    useEffect(() => {
        if (editDataFiled) {
            const staticData = {};
            editDataFiled?.static_field?.forEach(f => {
                staticData[f.name] = f.pre_value || ""
            })

            const additionalData = {};
            editDataFiled?.additiona_field?.forEach(f => {
                additionalData[f.component_key] = f.pre_value || "";
            })

            const specialData = {};
            editDataFiled?.special_field?.forEach(f => {
                specialData[f.name] = f.pre_value || "";
                if (f.attach) {
                    specialData[f.attach.name] = f.attach.pre_value || "";
                }
            })

            setFormData({
                ...staticData,
                ...additionalData,
                ...specialData
            })
        }
    }, [editDataFiled])


    const handleDescriptionChange = (data) => {
        setFormData(prev => {
            return {
                ...prev,
                description: data
            }
        })
    }

    const handlePhotoFileChange = (e) => {
        const files = Array.from(e.target.files);
        files.forEach((file) => uploadFile(file));
    }

    const uploadFile = async (file) => {
        try {
            const res = await callApi({
                api: '/uploadattachment',
                method: 'POST',
                data: { fileinput: file }
            })

            if (res && res?.status == 1) {
                showToast("file uploaded successfully", true);
                setFormData(prev => {
                    return {
                        ...prev,
                        projectfile: [...(prev.projectfile || []), { ...res.upload_response, file_url: res?.file_url }],
                    }
                })
            } else {
                showToast("file upload failed", false);
            }
        } catch (error) {
            console.error(error?.message || "Something went wrong");
        }
    }

    const onCurrencySelectDone = (data) => {
        setFormData(prev => {
            return {
                ...prev,
                price_currency: data?.item_key
            }
        })
    }

    const handlePhotoDelete = (index, file_name) => {
        const formDataFileArr = formData?.projectfile?.filter((file, i) => file.file_name !== file_name);
        setFormData(prev => {
            return {
                ...prev,
                projectfile: formDataFileArr
            }
        })
    }


    const renderInput = (field, key) => {
        const { label, name, type, is_required } = field || {};

        if (type == "select") {
            return (
                <div className="form-floating mb-4" key={name}>
                    <select className={`form-select ${errorData?.[name] ? "is-invalid" : ""}`} id={name} name={name} value={mainFormData?.[name]} onChange={handleStaticFieldChange}>
                        <option value="">Select</option>
                        {field.values?.map((opt, idx) => (
                            <option key={idx} value={opt.currency_code || opt.component_value_id}>
                                {opt.currency_symbol || opt.currency_code || opt.component_value_name}
                            </option>
                        ))}
                    </select>
                    <label>
                        {label}: {is_required ? <span className="required">*</span> : ""}
                    </label>
                    {name == "title" && (
                        <p id="title-chars-message" className="fst-italic text-muted d-md-block d-sm-none">
                            <span id="title-chars" className="title-chars">0</span>/70
                            characters. A great title needs at least 60 characters.				</p>
                    )}
                </div>
            )
        }

        if (type == "file") {
            return (
                <div className="mb-3" key={name}>
                    <label className="form-label">{label}</label>
                    <input
                        type="file"
                        name={name}
                        className={`form-control ${errorData?.[name] ? "is-invalid" : ""}`}
                        multiple={name.includes("[]")}
                        hidden
                        ref={photoRef}
                        onChange={handlePhotoFileChange}
                    />

                    <div className="mb-3">
                        <p className="fst-italic small text-muted mb-2">
                            Ads with photos sell up to 5X more!
                        </p>
                        <div className="upload-area mb-3" id="uploadfile" onClick={(e) => photoRef?.current?.click()}>
                            <i className="ri-upload-2-line fs-4"></i>
                            <label
                                className="btn btn-primary-light btn-sm z-1 mb-2"
                                htmlFor="avatarInput"
                            >
                                Upload Files
                            </label>
                            <p>Drag and Drop file here Or Click to select file</p>
                        </div>
                        <div id="uploadfile_container" className="ui-sortable"></div>
                        <p className="fst-italic small text-muted">
                            <b>Note:</b> Click on the image to select as a main image
                        </p>
                        <div id="uploadfile_container" className="ui-sortable">
                            {
                                formData?.projectfile?.length > 0 && formData?.projectfile?.map((file, i) => {
                                    return (
                                        <div
                                            id="thumbnail_1"
                                            className="thumbnail_sec defaultImage"
                                            data-name="8c95b0242b7cd46653faad9e4a48c8b5.png"
                                            key={i}
                                            style={{
                                                backgroundImage:
                                                    `url(${file.file_url})`,
                                            }}
                                            onClick={() => set_primary_image('thumbnail_1')}
                                        >
                                            <a
                                                role="button"
                                                className="ripple-effect ico btn btn-sm btn-circle btn-danger"
                                                onClick={(e) => handlePhotoDelete(i, file?.file_name)}
                                            >
                                                <i className="icon-feather-trash"></i>
                                            </a>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        {errorData?.[name] && (
                            <div className="invalid-feedback d-block">{errorData[name]}</div>
                        )}

                    </div>

                </div>
            )
        }

        return (
            <div className="form-floating mb-4" key={name}>
                <input
                    type={type}
                    className={`form-control ${errorData?.[name] ? "is-invalid" : ""}`}
                    id={name}
                    name={name}
                    placeholder=""
                    value={formData?.[name]}
                    onChange={handleStaticFieldChange}
                />
                <label>
                    {label}: {is_required ? <span className="required">*</span> : ""}
                </label>
                {errorData?.[name] && (
                    <div className="invalid-feedback d-block">{errorData[name]}</div>
                )}
            </div>
        )
    }

    const renderAdditionalField = (field) => {
        const { component_id, component_key, component_name, component_values, component_type, is_required, is_searchable, is_highlight, is_group, is_rangefilter } = field || {};

        const name = `component[${component_key}]`;
        const hasError = errorData?.[component_key];


        if (component_type === "SELECT") {
            return (
                <article className="col-lg-6" key={component_key}>
                    <div className="form-floating mb-4">
                        <select className={`form-select ${hasError ? "is-invalid" : ""}`} id={`component_${component_key}`} name={component_key} value={mainFormData?.[name]} onChange={handleStaticFieldChange}>
                            <option value="">Select</option>
                            {component_values?.map((opt) => (
                                <option key={opt.component_value_id} value={opt.component_value_id}>
                                    {opt.component_value_name}
                                </option>
                            ))}
                        </select>
                        <label>
                            {component_name}: {is_required === "1" && <span className="required">*</span>}
                        </label>
                        {hasError && (
                            <div className="invalid-feedback d-block">{hasError}</div>
                        )}
                    </div>
                </article>
            )
        }

        return (
            <article className="col-lg-6" key={component_key}>
                <div className="form-floating mb-4">
                    <input
                        type="text"
                        className={`form-control ${hasError ? "is-invalid" : ""}`}
                        id={`component_${component_key}`}
                        name={component_key}
                        placeholder=""
                        value={formData?.[component_key]}
                        onChange={handleStaticFieldChange}
                    />
                    <label className="form-label">
                        {component_name}: {is_required === "1" && <span className="required">*</span>}
                    </label>
                    {hasError && <div className="invalid-feedback d-block">{hasError}</div>}
                </div>
            </article>
        )
    };

    const renderSpecialField = (field, key) => {
        const { label, name, type, is_required } = field || {};
        const error = errorData?.[name];
        if (name == "description") {
            return (
                <div className="form-floating mb-4" key={key}>
                    <ReactQuill
                        value={formData?.description}
                        onChange={handleDescriptionChange}
                        placeholder="Ad description"
                        modules={{
                            toolbar: [
                                [
                                    { header: "1" },
                                    { header: "2" },
                                    { font: [] },
                                ],
                                [{ list: "ordered" }, { list: "bullet" }],
                                ["bold", "italic", "underline"],
                                ["link", "image"],
                                ["clean"],
                            ],
                        }}
                        formats={[
                            "header",
                            "font",
                            "size",
                            "bold",
                            "italic",
                            "underline",
                            "strike",
                            "list",
                            "bullet",
                            "blockquote",
                            "list",
                            "bullet",
                            "link",
                            "image",
                        ]}
                    />
                    {error && <div className="invalid-feedback d-block">{error}</div>}
                </div>
            )
        }

        if (name == "price") {
            return (
                <div key={key}>
                    <div>
                        <div className="show_for_fixed">
                            <div className="input-group mb-4">
                                <div
                                    className="btn-group bootstrap-select input-group-btn form-select1 m-0"
                                    style={{ width: "100px" }}
                                >
                                    <SearchSelect list={currencyList} onSelectDone={onCurrencySelectDone} />
                                </div>

                                <div className="form-floating">
                                    <input
                                        type="text"
                                        className={`form-control ${error ? "is-invalid" : ""}`}
                                        placeholder="Amount"
                                        name="price"
                                        id="price"
                                        value={formData?.price}
                                        onChange={handleStaticFieldChange}
                                    />
                                    <label className="form-label">
                                        Price: <span className="required">*</span>
                                    </label>
                                </div>

                                <span className="input-group-text" id="basic-addon2">
                                    .00
                                </span>
                                {error && <div className="invalid-feedback d-block">Price and currency is required</div>}
                            </div>
                        </div>
                    </div>

                    <div hidden>
                        <span className="realtime visible-md" rel="INPUT#price"></span>
                    </div>
                </div>

            )
        }

        if (name == "locality") {
            return (
                <div key={key}>
                    <MapField formData={formData} setFormData={setFormData} key={name} error={error} />
                </div>
            )

        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const errFieldArr = [];

        editDataFiled?.static_field?.forEach((f) => {
            if (f?.is_required) {
                errFieldArr.push(f?.name);
            }
        })

        editDataFiled?.special_field?.forEach((f) => {
            if(f?.name == 'location_addr') return;
            if (f?.is_required) {
                errFieldArr.push(f?.name);
            }
        })

        editDataFiled?.additiona_field?.forEach((f) => {
            if (f?.is_required) {
                errFieldArr.push(f?.component_key);
            }
        })

        const isValidated = checkRequiredValidation(errFieldArr);
        if (!isValidated) return;

        try {
            const res = await callApi({
                api: `/check_post_ads`,
                method: 'POST',
                data: {
                    ...formData
                }
            })
        if(res && res?.status == 1) {
            showToast("Project updated successfully", true);
            router.push("/projectclient/all");
        }
        } catch (error) {
            console.error(error?.message || "Something went wrong");
        }
    }

    return (
        <>
            <form className='form-horizontal' onSubmit={handleSubmit} >
                <div>
                    <div className='card border-0 shadow-sm postAds'>
                        <div className='card-body'>
                            <div className="text-center mb-3">
                                <h4>Post a Free Classified Ad:</h4>
                            </div>
                            {editDataFiled?.static_field?.map((f, i) => renderInput(f))}
                            <div className='row gx-3 remove_arrow_select'>
                                {editDataFiled?.additiona_field?.map((f, i) => renderAdditionalField(f))}
                            </div>
                            {editDataFiled?.special_field?.map((f, i) => {
                                return renderSpecialField(f, f.name);
                            })}

                            <div className="d-grid">
                                <button className="btn btn-primary btn-lg nextbtnproject">Save</button>
                            </div>

                        </div>
                    </div>
                </div>
            </form>
        </>
    )
}

export default ProjectEditForm
