"use client";

import React from "react";
import Swal from "sweetalert2";

export default function SweetAlert() {
  const handleClick = () => {
    Swal.fire({
      title: "Success!",
      text: "This is a SweetAlert in Next.js",
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  return (
    <div className="p-3">
      <h3>SweetAlert2 Example</h3>
      <button className="btn btn-primary" onClick={handleClick}>
        Show Alert
      </button>
    </div>
  );
}
