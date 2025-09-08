import React, { useEffect, useContext, useState } from 'react';
import { AppSettings } from '../../../config/app-settings';
import { Modal, InputGroup, Input, Button, SelectPicker } from 'rsuite';
import { alertError } from '../../../utils/sweetAlert2';
import Pagination from '../../../utils/pagination';
import FormModal from './modalListPlan';


function Plan() {
  const context = useContext(AppSettings);

  const [currentPage, setCurrentPage] = useState(1);
  const [length, setLength] = useState(30); // items per page
  const [searchTerm, setSearchTerm] = useState("");
  const [inputs, setInputs] = useState({
    id: '',
    img: '',
    full_name: '',
    option: '',
    plan: '',
    price: '',
    note: '',
  })

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  var handleTableHeight = function () {
    var targetHeight = window.innerHeight - document.getElementById('table').getBoundingClientRect().top;

    document.getElementById('table').style.height = targetHeight + 'px';
  };

  useEffect(() => {
    context.handleSetAppContentFullHeight(true);
    context.handleSetAppContentClass('p-0 bg-component px-3');
    handleTableHeight();

    return () => {
      context.handleSetAppContentFullHeight(false);
      context.handleSetAppContentClass('');
    };
    // eslint-disable-next-line
  }, []);

  const mockData = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    img: `img ${i + 1}`,
    full_name: "ຊື້ປະກັນຊີວິດອາຍຸ " + ([2 * (i + 1)] / 2) + " ເດືອນ - " + [2 * (i + 3)] / (2) + "ປີ",
    option: 'option' + (i + 1),
    plan: '001222655' + (i + 1),
    price: "200," + (i + 1) + "00",
    note: "NOTE" + (i + 1),
  }));

  const handleEdit = (item) => {
    setInputs({ ...item });
    handleOpen();
  }

  const filteredData = mockData.filter(item =>
    item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.plan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * length;
  const endIndex = startIndex + length;
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="h-100 py-0 my-0">
      <div className="app-content-padding fs-5 px-2 pb-2 pt-0">
        <div className='row '>
          <div className='col-8 fw-semibold fs-2 mb-2'>ລາຍການແຜນຄຸ້ມຄອງ</div>
          <div className='col-4 d-flex justify-content-end mb-2'>
            <button className="btn btn-theme btn-lg d-flex align-items-center rounded-3"
              onClick={handleOpen}>
              <i className='fas fa-plus fs-5' /><span className='d-lg-flex d-none ms-2'>ເພີ່ມ</span>
            </button>
          </div>
          <div className='col-lg-3 col-xs-4 mb-2'>
            <label className='form-label'>ທາງເລຶອກ</label>
            <SelectPicker block placeholder='ເລຶອກທາງເລຶອກ' />
          </div>
          <div className='col-lg-3 col-xs-4 mb-2'>
            <label className='form-label'>ແຜນ</label>
            <SelectPicker block placeholder='ເລຶອກທາງແຜນ' />
          </div>
          <div className='col-lg-6 col-xs-4'>
            <label className='form-label'>ຄົ້ນຫາ</label>
            <InputGroup>
              <Input className="fw-medium" placeholder="ຄົ້ນຫາຊື່ຄວາມຄຸ້ມຄອງ..."
                value={searchTerm} onChange={(e) => setSearchTerm(e)} />
              <InputGroup.Button><i className="fa fa-search fa-lg"></i></InputGroup.Button>
            </InputGroup>
          </div>
        </div>
        <div className="d-lg-flex align-items-center">
          <div className="d-lg-flex d-none align-items-center text-nowrap">
            <select value={length} className="form-select form-select-lg h-30px py-0 pe-30px"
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
      <div className="table-responsive" id='table'>
        <table className="table table-thead-sticky table-tfoot-sticky table-bordered
             align-middle table-px-10px table-py-6px table-hover table-sm table-striped text-nowrap fs-5">
          <thead>
            <tr className='bg-gray-200'>
              <th className="text-center">ລຳດັບ</th>
              <th>ຮູບ</th>
              <th>ຊື່ຄວາມຄຸ້ມຄອງ</th>
              <th>ທາງເລຶອກ</th>
              <th>ແຜນ</th>
              <th>ລາຄາ</th>
              <th>ໝາຍເຫດ</th>
              <th className='text-center'>ຈັດການ</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={item.id}>
                <td className="text-center">{index + 1}</td>
                <td className=' fw-semibold'>{item.img}</td>
                <td className=' fw-semibold'>{item.full_name}</td>
                <td className=' fw-semibold'>{item.option}</td>
                <td className=' fw-semibold'>{item.plan}</td>
                <td className=' fw-semibold'>{item.price}</td>
                <td className=' fw-semibold'>{item.note}</td>
                <td className='text-center'>
                  <button className="btn btn-cyan btn-sm rounded-3 fw-bold"
                    onClick={() => handleEdit(item)}>
                    <i className="fa fa-pen-to-square fs-5 fa-fw"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
          {/* <tfoot> <tr><td colSpan={10}></td></tr></tfoot> */}
        </table>
      </div>
      <FormModal open={open} setOpen={setOpen} inputs={inputs} setInputs={setInputs} />
    </div>
  );
}

export default Plan;