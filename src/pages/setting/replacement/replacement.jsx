import React, { useEffect, useContext, useState } from 'react';
import { AppSettings } from '../../../config/app-settings';
import { InputGroup, Input, SelectPicker } from 'rsuite';
import Pagination from '../../../utils/pagination';
import numeral from 'numeral';
import FormModal from './replacForm';


function Replacement() {
  const context = useContext(AppSettings);

  const [currentPage, setCurrentPage] = useState(1);
  const [length, setLength] = useState(30); // items per page
  const [searchTerm, setSearchTerm] = useState("");
  const [inputs, setInputs] = useState({
    id: '',
    duration: '',
    plan_fk1: '',
    plan_fk2: '',
    plan_fk3: '',
    start_date: '',
    end_date: '',
    monthsYear_fk: '',
    monthsYear_name: '',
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

  const months = [{ value: 1, dmy_name: 'ເດືອນ' }, { value: 2, dmy_name: 'ປີ' }];

  const getMonthName = (id) => {
    const found = months.find(m => m.value === id);
    return found ? found.dmy_name : "";
  };

  const mockData = Array.from({ length: 100 }, (_, i) => {
    const monthsYear_fk = Math.random() < 0.5 ? 0 : 1; // match months.value
    return {
      id: i + 1,
      duration: `ແຕ່ມື້ເລີ່ມເຂົ້າ ${i}-${i + 3} ເດືອນ ຈະໄດ້ຮັບ`,
      plan_fk1: (i + 10) + "0000 ກີບ",
      plan_fk2: (i + 15) + "0000 ກີບ",
      plan_fk3: (i + 20) + "0000 ກີບ",
      start_date: i,
      end_date: i + 1,
      monthsYear_fk,                           // numeric value (1 or 2)
      monthsYear_name: getMonthName(monthsYear_fk) // mapped name
    };
  });

  const plans = [
    { id: 1, p_name: 'ແຜນ 1', price: '100000' },
    { id: 2, p_name: 'ແຜນ 2', price: '200000' },
    { id: 3, p_name: 'ແຜນ 3', price: '300000' },
  ];

  const handleEdit = (item) => {
    setInputs({ ...item, });
    handleOpen();
  }

  const filteredData = mockData.filter(item =>
    item.duration.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * length;
  const endIndex = startIndex + length;
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="h-100 py-0 my-0">
      <div className="app-content-padding fs-5 px-2 pb-2 pt-0">
        <div className='row '>
          <div className='col-8 fw-semibold fs-2 mb-2'>ລາຍການສິນທົດແທນ</div>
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
      <div className="table-responsive shadow" id='table'>
        <table className="table table-thead-sticky table-tfoot-sticky table-bordered
             align-middle table-px-10px table-py-5px table-hover table-sm text-nowrap fs-5">
          <thead className='shadow'>
            <tr className="bg-gray-200 fs-4">
              <th rowSpan={2} className="text-center align-middle">ລຳດັບ</th>
              <th rowSpan={2} className="text-center align-middle">ໄລຍະເວລາຂອງການເຂົ້າປະກັນ</th>
              <th colSpan={3} className="text-center align-middle">ສິນທົດແທນກໍລະນີເສຍຊີວິດຈະໄດ້ຮັບ</th>
              <th rowSpan={2} className="text-center align-middle">ເດືອນເລີ່ມຕົ້ນ</th>
              <th rowSpan={2} className="text-center align-middle">ເດືອນສິ້ນສຸດ</th>
              <th rowSpan={2} className="text-center align-middle">ຈັດການ</th>
            </tr>
            <tr className="bg-gray-200">
              {plans.map((plan) => (
                <th key={plan.id} className="text-center align-middle">
                  {plan.p_name}
                  <p className='text-green fw-bold fs-4 mb-n1'>{numeral(plan.price).format(0, 0)} ກີບ/ເດືອນ</p>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentData.map((item, index) => (
              <tr key={item.id}>
                <td className="text-center">{index + 1}</td>
                <td className=' fw-semibold'>{item.duration}</td>
                <td className=' fw-semibold'>{numeral(item.plan_fk1).format(0, 0)}</td>
                <td className=' fw-semibold'>{numeral(item.plan_fk2).format(0, 0)}</td>
                <td className=' fw-semibold'>{numeral(item.plan_fk3).format(0, 0)}</td>
                <td className=' fw-semibold'>{item.start_date} {item.monthsYear_name}</td>
                <td className=' fw-semibold'>{item.end_date} {item.monthsYear_name}</td>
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

export default Replacement;