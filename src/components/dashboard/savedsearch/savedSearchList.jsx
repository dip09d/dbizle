"use client";
import { useEffect, useState } from "react";
import { callApi } from "@/utils/callApi";
import Link from "next/link";
import { Modal, Button, Spinner } from "react-bootstrap";
import style from './savesearch.module.css'

export default function SavedSearch() {
  const [searchList, setSearchList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  // 🟢 Fetch Saved Search List
  const fetchSearchList = async () => {
    try {
      const res = await callApi({ method: "GET", api: "/my_search" });
      if (res?.status === 1) {
        setSearchList(res.data.saved_search || []);
      }
    } catch (err) {
      console.error("Error fetching saved search:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🗑 Delete Search
  const handleDelete = async () => {
    try {
      await callApi({
        method: "POST",
        api: "/add_remove_fav_search",
        data: {
          action_type: "save_search",
          search_id: deleteId,
          cmd: "remove",
        },
      });
      setSearchList((prev) =>
        prev.filter((item) => item.search_id !== deleteId)
      );
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setShowDelete(false);
    }
  };

  useEffect(() => {
    fetchSearchList();
  }, []);

  return (
    <>
      <div className={`dashboard-box ${style.save_search}`}>
        <div className="headline">
          <h5>Saved Search</h5>
        </div>

        <div className="content">
          {loading ? (
            <div className="text-center p-4">
              <div
                className="spinner-border text-primary"
                style={{ width: "2.5rem", height: "2.5rem" }}
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <ul className="dashboard-box-list" id="search_list">
              {searchList.length > 0 ? (
                searchList.map((item) => (
                  <li key={item.search_id}>
                    {/* Job Listing */}
                    <div className="job-listing">
                      <div className="job-listing-details">
                        <div className="job-listing-description">
                          <h5 className="fw-normal">
                            <Link href={item.search_url}>
                              {item.search_name}
                            </Link>
                          </h5>
                        </div>
                      </div>
                    </div>
                    {/* Buttons */}
                    <div className="buttons-to-right">
                      <Link
                        href={item.search_url}
                        className="btn btn-sm btn-outline-danger ico"
                        title="View"
                      >
                        <i className="bi bi-eye"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => {
                          setDeleteId(item.search_id);
                          setShowDelete(true);
                        }}
                        className="btn btn-sm btn-outline-danger ico del_search"
                        title="Remove"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </li>
                ))
              ) : (
                <p className="text-center py-3 mb-0">
                  No saved searches found.
                </p>
              )}
            </ul>
          )}
        </div>
      </div>

      {/* 🗑 Delete Modal */}
      <Modal show={showDelete} onHide={() => setShowDelete(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this search?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
