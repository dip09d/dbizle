import { useToast } from "@/context/toastContext/toastContext";
import { callApi } from "@/utils/callApi";
import React, { useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const NumberEnqueryModal = ({ show, handleClose, data, onNumberEnquerySuccess }) => {
    const { showToast } = useToast()
    const [formData, setFormData] = useState({
        fullname: "",
        phone: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.fullname.trim()) newErrors.fullname = "Name is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone is required";
        else if (!/^[0-9]{10}$/.test(formData.phone))
            newErrors.phone = "Enter a valid 10-digit number";
        return newErrors;
    };

    const handleSubmit = async () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const res = await callApi({
                api: `/contact_form_check`,
                method: "POST",
                data: {
                    ...formData,
                    enquiry_for: data?.type == "phone" ? "P" : "W",
                    project_id: data?.project_id,
                    form_type: "enquiry"
                }
            })

           if(res && res?.status == 1) {
            setFormData({});
            handleClose();
            onNumberEnquerySuccess({...data, ...res?.data});
           }
        } catch (error) {
            showToast(error?.message || "Something went wrong", false);
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <div className="mycustom-modal">
                <Modal.Header closeButton>
                    <Modal.Title>Submit your details to view phone Number</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form id="contact_message">
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="fullname"
                                        value={formData.fullname}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        isInvalid={!!errors.fullname}
                                    />
                                    {errors.fullname && (
                                        <div className="text-danger small">{errors.fullname}</div>
                                    )}
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        isInvalid={!!errors.phone}
                                    />
                                    {errors.phone && (
                                        <div className="text-danger small">{errors.phone}</div>
                                    )}
                                </Form.Group>
                            </Col>
                        </Row>
                    </Form>

                    <div className="d-flex justify-content-end gap-2">
                        <Button variant="dark" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button variant="primary" onClick={handleSubmit}>
                            Send
                        </Button>
                    </div>
                </Modal.Body>
            </div>
        </Modal>
    );
};

export default NumberEnqueryModal;
