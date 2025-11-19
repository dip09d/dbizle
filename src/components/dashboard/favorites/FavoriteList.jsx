'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Modal, Button, Spinner } from 'react-bootstrap';  // ✅ React-Bootstrap
import { callApi } from '@/utils/callApi';
import { ads_noimage } from "@/constants";
import style  from "./favorite.module.css"

const FavouriteAds = () => {
  const [favList, setFavList] = useState([]);
  const [pagination, setPagination] = useState({ total_page: 1, current_page: 1 });
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Fetch favourite ads
  const getFavList = async (page = 1) => {
    try {
      setLoading(true);
      const res = await callApi({ api: `/my_favorites?page=${page}`, method: 'GET' });

      if (res?.status === 1 && res.data?.all_projects) {
        setFavList(res.data.all_projects);
        setPagination({
          total_page: res.data.total_page,
          current_page: res.data.current_page,
        });
      } else {
        setFavList([]);
      }
    } catch (err) {
      console.error('Error loading favourites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFavList(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.total_page) {
      router.push(`?page=${page}`);
    }
  };

  // ✅ Open delete modal
  const openDeleteModal = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  // ✅ Confirm delete with API call
  const confirmDelete = async () => {
    if (!selectedId) return;
    setDeleting(true);

    try {
      const res = await callApi({
        api: `/add_remove_fav_search`,
        method: 'POST',
        data: {
          action_type: 'favorite',
          project_id: selectedId,
          cmd: 'remove',
        },
      });

      if (res.status === 1) {
        setFavList((prev) => prev.filter((ad) => ad.project_id !== selectedId));
      } else {
        alert(res.message || 'Failed to remove favourite.');
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Something went wrong.');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
      setSelectedId(null);
    }
  };

  return (
    <>
      <div className={`dashboard-box ${style.favourite}`}>
        <div className="headline">
          <h5>My Favourite Advertisement</h5>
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
          ) : favList.length === 0 ? (
            <div className="text-center py-3 text-muted">No favourites found.</div>
          ) : (
            <ul className="dashboard-box-list">
              {favList.map((ad) => (
                <li key={ad.project_id}>
                  <div className="job-listing">
                    <Link href={ad.ads_details_url} className="job-listing-company-logo" target="_blank">
                      <Image
                        src={
                          ad.project_file && ad.project_file.trim() !== ''
                            ? ad.project_image
                            : ads_noimage
                        }
                        alt={ad.project_title || 'Ad Image'}
                        width={100}
                        height={100}
                        style={{ objectFit: 'cover' }}
                      />
                    </Link>

                    <div className="job-listing-details">
                      <div className="job-listing-description">
                        <h5 className="job-listing-title">
                          <Link href={`https://beta.dbizle.com/item/${ad.project_url}`} target="_blank">
                            {ad.project_title}
                          </Link>
                        </h5>

                        <div className="job-listing-footer">
                          <ul>
                            <li><i className="ri-hashtag"></i> {ad.category_name || 'N/A'}</li>
                            <li><i className="ri-map-pin-line"></i> {ad.state_name || 'N/A'}</li>
                            <li><i className="ri-time-line"></i> {ad.posted_ago || 'N/A'}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="buttons-to-right">
                    <button
                      className="btn btn-sm btn-outline-danger ico del_fav"
                      onClick={() => openDeleteModal(ad.project_id)}
                      title="Remove"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Pagination */}
      {!loading && pagination.total_page > 1 && (
        <ul className="pagination justify-content-center mt-3">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>«</button>
          </li>

          {Array.from({ length: pagination.total_page }, (_, i) => i + 1).map((pageNum) => (
            <li key={pageNum} className={`page-item ${pageNum === currentPage ? 'active' : ''}`}>
              <button className="page-link" onClick={() => handlePageChange(pageNum)}>{pageNum}</button>
            </li>
          ))}

          <li className={`page-item ${currentPage === pagination.total_page ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>»</button>
          </li>
        </ul>
      )}

      {/* ✅ React-Bootstrap Delete Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Remove Favourite</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to remove this favourite ad?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Yes, Delete'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default FavouriteAds;
