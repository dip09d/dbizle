import React from 'react'

const SubChildCategoryList = ({ list, loading, onSelect }) => {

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
            {!loading && Array.isArray(list) && list?.map((item, i) => {
                return (
                    <a
                        key={i}
                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                        onClick={() => onSelect(item)}
                    >
                        {item?.category_sub_subchild_name} <i className="bi bi-chevron-right fs-4"></i>
                    </a>
                )
            })}

        </div>

    )
}

export default SubChildCategoryList
