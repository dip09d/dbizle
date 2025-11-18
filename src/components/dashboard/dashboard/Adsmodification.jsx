import React from 'react'
const Adsmodification = ({ data }) => {
  return (
    <>
        {/* Modification Required */}
        <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white fw-bold">
            Modification Required
            </div>
            <ul className="list-group list-group-flush">
            <li className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                <h6 className="fw-semibold mb-1">2 BHK Apartment in Delhi</h6>
                <small className="text-muted">Posted 3 days ago</small>
                </div>
                <a href="#" className="btn btn-sm btn-outline-danger">
                Edit
                </a>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                <h6 className="fw-semibold mb-1">Used Car - Honda City</h6>
                <small className="text-muted">Posted 1 week ago</small>
                </div>
                <a href="#" className="btn btn-sm btn-outline-danger">
                Edit
                </a>
            </li>
            </ul>
        </div>
    </>
  );
}

export default Adsmodification