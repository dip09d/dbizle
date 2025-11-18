"use client";
import { useToast } from "@/context/toastContext/toastContext";
import { callApi } from "@/utils/callApi";
import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const SaveSearchModal = ({ show, handleClose }) => {
  const [search_name, setSearch_name] = useState("");
  const [search_url, setSearch_url] = useState("");
  const { showToast } = useToast()
  const [is_saving, setIs_saving] = useState(false);

  useEffect(() => {
    if(typeof window !== "undefined") {
        setSearch_url(window.location.href || "");
    }
  }, [])

  const handleSubmit = async () => {
    setIs_saving(true);
    try {
        const res = await callApi({
            api: "/save_search",
            method: "POST",
            data: {
                search_name: search_name,
                search_url: search_url
            }
        })
        if(res && res?.status == 1) {
            showToast("Search saved successfully");
            setSearch_name("");
            handleClose();
        }
    } catch (error) {
        showToast(error?.message || "Something went wrong", false);
    } finally {
        setIs_saving(false)
    }
  };


  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Save Search</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Name this search</p>
        <Form.Control
          type="text"
          id="search_name"
          placeholder="Enter name"
          value={search_name}
          onChange={(e) => setSearch_name(e.target.value)}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="dark" onClick={handleClose}>
          Cancel
        </Button>
        <Button disabled={is_saving} variant="primary" onClick={handleSubmit}>
          {is_saving ? 'Saving...' : 'Save'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SaveSearchModal;
