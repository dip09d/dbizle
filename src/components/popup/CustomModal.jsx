"use client";

import { useEffect } from "react";

export default function CustomModal({ 
  id = "myModal", 
  isOpen, 
  onClose, 
  header, 
  body, 
  footer, 
  size = "lg", 
  zIndex = 10000,
}) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <>
      {isOpen && (
        <div
          className="modal-backdrop fade show"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: zIndex - 1,
          }}
        ></div>
      )}

      <div
        id={id}
        className={`modal fade ${isOpen ? "show" : ""}`}
        role="dialog"
        aria-hidden={!isOpen}
        style={{ display: isOpen ? "block" : "none", zIndex }}
      >
        <div
          className={`modal-dialog modal-dialog-centered modal-${size}`}
          role="document"
        >
          <div className="modal-content mycustom-modal">
            {header && (
              <div className="modal-header">
                {typeof header === "string" ? (
                  <h5 className="modal-title">{header}</h5>
                ) : (
                  header
                )}
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={onClose}
                ></button>
              </div>
            )}

            {body && <div className="modal-body">{body}</div>}

            {footer && <div className="modal-footer">{footer}</div>}
          </div>
        </div>
      </div>
    </>
  );

}
