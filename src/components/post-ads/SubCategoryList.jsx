"use client";
import React from 'react'

// category_subchild_icon
// : 
// ""
// category_subchild_id
// : 
// "14"
// category_subchild_key
// : 
// "used-cars-for-sale"
// category_subchild_name
// : 
// "Used Cars"
// is_popular
// : 
// "1"

const SubCategoryList = ({ list, loading, onSelect }) => {

    return (
        <div className="list-group childList">
            {loading && <div className="text-center p-4">
                <div
                    className="spinner-border text-primary"
                    style={{ width: "2.5rem", height: "2.5rem" }}
                    role="status"
                >
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>}
            {!loading && list?.map((item, i) => {
                return (
                    <a
                        key={i}
                        role="button"
                        onClick={() => onSelect(item)}
                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                    >
                        {item?.category_subchild_name} <i className="bi bi-chevron-right fs-4"></i>
                    </a>
                )
            })}
        </div>

    )
}

export default SubCategoryList
