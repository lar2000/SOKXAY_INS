import React, { useState, useEffect, useContext } from 'react';
import { AppSettings } from './../../config/app-settings';
import Pagination from './../../utils/pagination';

function OpenCloseFunction() {

  const [currentPage, setCurrentPage] = useState(1);
  const [length, setLength] = useState(30); // items per page
  const [searchTerm, setSearchTerm] = useState("");

  const [data, setData] = useState(() =>
    Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      full_name: "Menu Function " + (i + 1),
      status: Math.random() < 0.5 ? 0 : 1, // 0 or 1
    }))
  );

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  const context = useContext(AppSettings);
  var handleTableHeight = function () {
    var targetHeight = window.innerHeight - document.getElementById('table').getBoundingClientRect().top;

    document.getElementById('table').style.height = targetHeight + 'px';
  };

  const handleToggleStatus = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: item.status === 1 ? 0 : 1 } : item
      )
    );
  };

  // toggle all rows
  const handleToggleAll = (checked) => {
    setData((prev) => prev.map((item) => ({ ...item, status: checked ? 1 : 0 })));
  };

  const allChecked = data.every((item) => item.status === 1);


  useEffect(() => {
    context.handleSetAppContentFullHeight(true);
    context.handleSetAppContentClass('p-0 bg-component px-3');
    handleTableHeight();

    return () => {
      context.handleSetAppContentFullHeight(false);
      context.handleSetAppContentClass('');
    };
  }, []);

  const filteredData = data.filter(item =>
    item.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * length;
  const endIndex = startIndex + length;
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="h-100 py-0 my-0">
      <div className="app-content-padding px-2 pb-3 pt-0">
        <div className="d-lg-flex mb-lg-3 mb-2">
          <h1 className="page-header mb-2 flex-1">ເປີດ-ປິດຟັງຊັນ</h1>
          <span className="d-flex align-items-center">
            <div className="position-relative me-2">
              <input type="text" className="form-control form-control-lg pe-5 w-300px rounded-3" 
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." />
              <button className="btn position-absolute btn-lg end-0 top-0 shadow-none">
                <i className="fa fa-search fa-lg"></i>
              </button>
            </div>
            {/* <button className="btn btn-secondary btn-lg d-flex me-2"
              // data-bs-toggle="modal" data-bs-target="#modalAgent"
              onClick={handleOpen}
            >
              <i className="fas fa-plus d-flex me-lg-2 align-items-center" />
              <span className='d-lg-flex d-none'>ເພິ່ມຂໍ້ມູນ</span>
            </button>
          </span>
          <span className='d-lg-flex d-none'>
            <button className="btn btn-success d-flex align-items-center rounded-3">
              <i className="fas fa-cloud-arrow-up me-2" />
              Export Excel
            </button> */}
          </span>
        </div>
        <div className="d-lg-flex align-items-center mb-n2">
          <div className="d-lg-flex d-none align-items-center text-nowrap">
            <select value={length} className="form-select form-select-lg ms-2 h-30px py-0 ps-2 pe-30px"
              onChange={(e) => {
                setLength(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value="30">30</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>

          </div>
          <div className="d-lg-block d-none ms-2 text-body text-opacity-50">
            {data.length} results found
          </div>
          <ul className="pagination pagination-sm mb-0 ms-auto justify-content-center">
            <Pagination total={data.length} length={length}
              currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </ul>
        </div>
      </div>
      <div className="table-responsive mt-2" id="table">
        <table className="table table-thead-sticky table-tfoot-sticky table-bordered table-hover text-nowrap fs-4">
          <thead>
            <tr className='shadow'>
              <th>
                <div className="form-check d-flex justify-content-center my-0 mx-n1">
                  <input type="checkbox" className="form-check-input"
                    checked={allChecked} onChange={(e) => handleToggleAll(e.target.checked)} />
                </div>
              </th>
              <th className='text-center'>ລຳດັບ</th>
              <th>ຊື່ເມນູ</th>
              <th className='text-center'>ສະຖານະ</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={item.id}>
                <td>
                  <div className="form-check d-flex justify-content-center my-0 mx-n1">
                    <input type="checkbox" className="form-check-input"
                      checked={item.status === 1} onChange={() => handleToggleStatus(item.id)} />
                  </div>
                </td>
                <td className='text-center'>{startIndex + index + 1}</td>
                <td>{item.full_name}</td>
                <td className='text-center'>
                  {item.status === 1 ? (
                    <span className="badge border border-success text-success rounded d-inline-flex align-items-center fs-5">
                      <i className="fa fa-circle-check fa-fw me-2"></i> ເປີດໃຊ້ງານ
                    </span>) : (
                    <span className="badge border border-danger text-danger rounded d-inline-flex align-items-center fs-5">
                      <i className="fa fa-circle-xmark fa-fw me-2"></i> ປີດໃຊ້ງານ
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

export default OpenCloseFunction;