import React, { useState, useEffect, useContext } from 'react';
import { AppSettings } from '../../../config/app-settings';
import Pagination from '../../../utils/pagination';
import AgentModal from './agentForm';

function AgentList() {

  const [currentPage, setCurrentPage] = useState(1);
  const [length, setLength] = useState(30); // items per page
  const [inputs, setInputs] = useState({
    agent_id: '',
    img: '',
    full_name: '',
    birthday: '',
    card_id: '',
    phoneNumber: '',
    email: '',
    province: '',
    district: '',
    village: '',
    document: '',
    bank_fk: '',
    channel_fk: '',
    account_id: '',
    account_name: '',

    f_commision: '',
    next_commision: '',
    tax: '',
  })

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  const context = useContext(AppSettings);
  var handleTableHeight = function () {
    var targetHeight = window.innerHeight - document.getElementById('table').getBoundingClientRect().top;

    document.getElementById('table').style.height = targetHeight + 'px';
  };

  const mockData = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    agent_id: "LI0825-010" + (i + 1),
    img: `img ${i + 1}`,
    full_name: "ນາງ ບົວຄໍາ ພົມມະພອນ" + (i + 1),
    birthday: '21/12/202' + (i + 1),
    card_id: '001222655' + (i + 1),
    phoneNumber: "020 123456" + (i + 1),
    email: "example.7" + (i + 1) + '@gmail.com',
    province: "province0" + (i + 1),
    district: "district00" + (i + 1),
    village: "village000" + (i + 1),
    document: 'file.(pdf,jpg,..)',
    bank_fk: 'BcelOne',
    channel_fk: 'Broker...',
    account_name: "BOUAKHAM PHOMMAPHONE MRS",
    account_id: "05012000012931500" + (i),
    f_commision: '65%',
    next_commision: "10%",
    tax: "5%",
  }));


  useEffect(() => {
    context.handleSetAppContentFullHeight(true);
    context.handleSetAppContentClass('p-0 bg-component px-3');
    handleTableHeight();

    return () => {
      context.handleSetAppContentFullHeight(false);
      context.handleSetAppContentClass('');
    };
  }, []);
  
  const handleEdit = (item) => {
    setInputs({
      agent_id: item.agent_id || '',
      img: item.img || '',
      full_name: item.full_name || '',
      birthday: item.birthday || '',
      card_id: item.card_id || '',
      phoneNumber: item.phoneNumber || '',
      email: item.email || '',
      province: item.province || '',
      district: item.district || '',
      village: item.village || '',
      document: item.document || '',
      bank_fk: item.bank_fk || '',
      channel_fk: item.channel_fk || '',
      account_id: item.account_id || '',
      account_name: item.account_name || '',
      f_commision: item.f_commision || '',
      next_commision: item.next_commision || '',
      tax: item.tax || '',
    });

    setOpen(true); // open your modal
  };

  const startIndex = (currentPage - 1) * length;
  const endIndex = startIndex + length;
  const currentData = mockData.slice(startIndex, endIndex);

  return (
    <div className="h-100 py-0 my-0">
      <div className="app-content-padding px-2 pb-3 pt-0">
        <div className="d-lg-flex mb-lg-3 mb-2">
          <h1 className="page-header mb-2 flex-1">ຂໍ້ມູນຕົວແທນຂາຍປະກັນ</h1>
          <span className="d-flex align-items-center">
            <div className="position-relative me-2">
              <input type="text" className="form-control form-control-lg pe-5 w-300px rounded-3" placeholder="Search..." />
              <button className="btn position-absolute btn-lg btn-default border end-0 top-0 shadow-none"><i className="fa fa-search fa-lg"></i></button>
            </div>
            <button className="btn btn-secondary btn-lg d-flex me-2"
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
            </button>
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
            {mockData.length} results found
          </div>
          <ul className="pagination pagination-sm mb-0 ms-auto justify-content-center">
            <Pagination total={mockData.length} length={length}
              currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </ul>
        </div>
      </div>
      <div className="table-responsive mt-2" id="table">
        <table className="table table-thead-sticky table-tfoot-sticky table-bordered table-px-10px table-py-6px table-hover table-sm table-striped text-nowrap fs-5">
          <thead>
            <tr className='shadow'>
              <th>No.</th>
              <th>ລະຫັດ</th>
              <th>ຮູບ</th>
              <th>ຊື່ຕົວແທນ</th>
              <th>ເບີໂທລະສັບ</th>
              <th>ຊື່ບັນຊີ</th>
              <th>ເລກບັນຊີ</th>
              <th>% ເດືອນແລກ</th>
              <th>% ເດືອນຕໍ່ໄປ</th>
              <th>ອາກອນ</th>
              <th>ຈັດການ</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={item.id}>
                <td>{startIndex + index + 1}</td>
                <td>{item.agent_id}</td>
                <td>{item.img}</td>
                <td>{item.full_name}</td>
                <td>{item.phoneNumber}</td>
                <td>{item.account_name}</td>
                <td>{item.account_id}</td>
                <td>{item.f_commision}</td>
                <td>{item.next_commision}</td>
                <td>{item.tax}</td>
                <td>
                  <div className='d-flex justify-content-center align-items-center cursor-pointer'
                  onClick={() => handleEdit(item)}>
                    <i className='fas fa-edit text-cyan'></i>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* ======================Modal-Form===================================== */}

      <AgentModal inputs={inputs} setInputs={setInputs}
        open={open} setOpen={setOpen} />

    </div>
  );
}

export default AgentList;