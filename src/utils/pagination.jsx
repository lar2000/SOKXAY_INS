// eslint-disable-next-line react/prop-types
import React from "react";
const Pagination = ({ total, length, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(total / length);

  const goToPage = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const start = (currentPage - 1) * length + 1;
  const end = Math.min(currentPage * length, total);

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="row mt-2 justify-content-between">
      <div className="d-flex align-items-center">
        <div className="d-lg-flex d-none text-center fw-medium mb-2" aria-live="polite" role="status">
          ສະແດງ {start} - {end} ຈາກ {total} ລາຍການ:
        </div>
        <div className="d-md-flex justify-content-between align-items-center dt-layout-end col-md-auto ms-2">
            <ul className="pagination pagination-sm mb-0 ms-auto justify-content-center">
              <li className={`dt-paging-button page-item mb-2 ${currentPage === 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => goToPage(1)} disabled={currentPage === 1} aria-label="First">«</button>
              </li>
              <li className={`dt-paging-button page-item mb-2 ${currentPage === 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous">‹</button>
              </li>

              {getPageNumbers().map((page, index) => (
                <li key={index} className={`dt-paging-button page-item mb-2 ${currentPage === page ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`}>
                  {page === '...' ? (
                    <span className="page-link">...</span>
                  ) : (
                    <button className="page-link" onClick={() => goToPage(page)}>{page}</button>
                  )}
                </li>
              ))}

              <li className={`dt-paging-button page-item mb-2 ${currentPage === totalPages ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next">›</button>
              </li>
              <li className={`dt-paging-button page-item mb-2 ${currentPage === totalPages ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => goToPage(totalPages)} disabled={currentPage === totalPages} aria-label="Last">»</button>
              </li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
