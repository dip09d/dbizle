"use client";
import React from "react";
import { Modal, Button } from "react-bootstrap";
import { useRouter } from "next/navigation";

const RegisterSuccessModal = ({ show, handleClose, title, message }) => {
    const router = useRouter();
    const handleModalClose = () => {
        handleClose();
        router.push("/");
    }
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      backdrop="static"
      keyboard={false}
      dialogClassName="mycustom-modal"
    >
      <div className="modal-content mycustom-modal">
        <div className="modal-header d-flex justify-content-between align-items-center">
          <h4 className="modal-title mb-0">{title}</h4>
          <button
            type="button"
            className="bootbox-close-button close"
            data-dismiss="modal"
            aria-hidden="true"
            style={{ display: "none" }}
          >
            ×
          </button>
          <Button
            variant="primary"
            className="pull-right"
            onClick={handleModalClose}
            data-bb-handler="ok"
          >
            Ok
          </Button>
        </div>

        <div className="modal-body">
          <div className="bootbox-body">
            {message}
          </div>
        </div>

        <div className="modal-footer" style={{ display: "none" }}></div>
      </div>
    </Modal>
  );
};

export default RegisterSuccessModal;
