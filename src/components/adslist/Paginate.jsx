"use client";
import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

const Paginate = ({ loading, paginationData }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const pageFromParams = parseInt(searchParams.get("page") || "1", 10);

    useEffect(() => {
        setCurrentPage(pageFromParams - 1);
    }, [pageFromParams]);

    const handlePageClick = (selectedItem) => {
        const newPage = selectedItem.selected + 1;
        setCurrentPage(selectedItem.selected);


        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage);

        router.push(`${pathname}?${params.toString()}`);
    };

    if(loading) {
        return null;
    }

    return (
        <div>
            <ReactPaginate
                // previousLabel={"←"}   
                // nextLabel={"→"}       
                previousLabel={"<<"}
                nextLabel={">>"}
                breakLabel={"..."}
                pageCount={paginationData?.total_page}
                marginPagesDisplayed={2}
                pageRangeDisplayed={5}
                onPageChange={handlePageClick}
                containerClassName={"pagination"}
                pageClassName={"page-item"}
                pageLinkClassName={"page-link"}
                previousClassName={"page-item"}
                previousLinkClassName={"page-link"}
                nextClassName={"page-item"}
                nextLinkClassName={"page-link"}
                breakClassName={"page-item disabled"}
                breakLinkClassName={"page-link"}
                activeClassName={"active"}
                forcePage={currentPage}
            />

            {/* Inline CSS */}
            <style>{`
        .pagination {
          display: flex;
          list-style: none;
          padding: 0;
          justify-content: center;
          align-items: center;
        }

        .page-item {
          margin: 0 3px;
        }

        .page-link {
          display: block;
          padding: 6px 12px;
          cursor: pointer;
          border: 1px solid #ddd;
          border-radius: 4px;
          text-decoration: none;
          user-select: none;
        }

        .page-item.active .page-link {
          background-color: #01cf2c;
          color: white;
          border-color: #01cf2c;
        }

        .page-item.disabled .page-link {
          cursor: not-allowed;
          opacity: 0.5;
        }

        /* Optional: hover effect */
        .page-link:hover:not(.disabled) {
          background-color: #f0f0f0;
        }
      `}</style>
        </div>
    );
};

export default Paginate;
