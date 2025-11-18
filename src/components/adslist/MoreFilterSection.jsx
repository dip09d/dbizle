"use client";
import React, { useState, useRef, useEffect } from 'react'

const MoreFilterSection = ({ filterPreset, handleDoneClick, filterData, setFilterData, handleKeyWordSearch }) => {

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleOutsideClick);
        } else {
            document.removeEventListener("mousedown", handleOutsideClick);
        }

        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isOpen]);

    const handleRangeFilterChange = (component_key, min_max_key, value) => {
        setFilterData(prev => {
            return {
                ...prev,
                [`component[${component_key}][${min_max_key}]`]: value
            }
        })
    }

    const handleRadioFilterChange = (component_key, value) => {
        setFilterData(prev => {
            return {
                ...prev,
                [`component[${component_key}]`]: value
            }
        })
    }




    const renderField = (f) => {
        if (f?.is_rangefilter == 1) {
            return (
                <div className="row">
                    <div className="col">
                        <label>{f?.component_name} </label>
                        <input
                            type="text"
                            placeholder="Min"
                            className="form-control"
                            value={filterData?.[`component[${f?.component_key}][min]`] ?? ""}
                            onChange={(e) => handleRangeFilterChange(f?.component_key, "min", e.target.value)}
                        />
                    </div>
                    <div className="col">
                        <label>{f?.compoennt_name}</label>
                        <input
                            type="text"
                            placeholder="Max"
                            className="form-control"
                            value={filterData?.[`component[${f?.component_key}][max]`] ?? ""}
                            onChange={(e) => handleRangeFilterChange(f?.component_key, "max", e.target.value)}
                        />
                    </div>
                </div>
            )
        }

        if (f?.is_rangefilter == 0) {
            return (
                <div className="btn-group btn-group-light hide-tick d-flex flex-wrap gap-2">
                    {f?.component_values?.map((v, i) => {
                        return (
                            <div key={i}>
                                <input
                                    type="radio"
                                    className="btn-check"
                                    id={v?.component_value_id}
                                    name={v?.component_value_key}
                                    value={v?.component_value_id}
                                    checked={filterData?.[`component[${f?.component_key}]`] == v?.component_value_id}
                                    onChange={(e) => handleRadioFilterChange(f?.component_key, e.target?.value)}
                                />
                                <label
                                    className="btn btn-outline-light btn-sm rounded-pill"
                                    htmlFor={v?.component_value_id}
                                >
                                    {v?.component_value_name}
                                </label>
                            </div>
                        )
                    })}
                </div>
            )
        }
    }


    const handleDone = () => {
        handleDoneClick("more_filters");
        setIsOpen(false);
    }
    return (
        <article className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
            <div className="select-dropdown d-grid mb-3 drop-more1 search-box" ref={dropdownRef}>
                <h6>More Filter</h6>
                <div className="dropdown d-grid">
                    <a
                        onClick={toggleDropdown}
                        role="button"
                        className="btn btn-form-control dropdown-toggle"
                    >

                        More Filter
                    </a>

                    <div className={`dropdown-menu dropdown-menu-end ${isOpen ? "show" : ""}`} style={{ width: "350px" }}>
                        <div className="scrollY moreF pe-0" style={{ maxHeight: "300px", overflowY: "auto" }}>
                            <div className="pe-3">

                                {/* Keyword Search */}
                                <div className="form-field mb-3">
                                    <h6>Keyword Search</h6>
                                    <input
                                        type="text"
                                        placeholder="E.g. Pool, Security, Ref ID Number"
                                        id="term"
                                        name="term"
                                        className="form-control"
                                        value={filterData?.term}
                                        onChange={handleKeyWordSearch}
                                    />
                                </div>

                                {/* Dynamic Filters */}
                                {filterPreset?.component?.length > 0 &&
                                    filterPreset.component.map((field) => (
                                        <div className="mb-3" key={field.component_key}>
                                            <h6>{field.component_name}</h6>
                                            {renderField(field)}
                                        </div>
                                    ))
                                }
                            </div>
                        </div>

                        {/* FOOTER ALWAYS VISIBLE */}
                        <div className="d-flex justify-content-between p-3 border-top bg-white sticky-bottom">
                            <button type="button" className="btn btn-outline-secondary btn-sm">
                                Reset
                            </button>
                            <button type="button" className="btn btn-primary btn-sm" onClick={handleDone}>
                                Done
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </article>
    )
}

export default MoreFilterSection
