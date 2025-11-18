"use client";
import React from "react";

const FullPageLoader = ({ loading }) => {
  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)", 
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    opacity: loading ? 1 : 0, 
    pointerEvents: loading ? "all" : "none", 
    transition: "opacity 0.5s ease", 
  };

  const spinnerStyle = {
    width: 40, 
    height: 40,
    border: "4px solid #f3f3f3", 
    borderTop: "4px solid #01cf2c", 
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  const keyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  return (
    <div style={overlayStyle}>
      <style>{keyframes}</style>
      <div style={spinnerStyle}></div>
    </div>
  );
};

export default FullPageLoader;
