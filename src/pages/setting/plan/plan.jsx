import React, { useEffect, useContext, useState } from 'react';
import { AppSettings } from '../../../config/app-settings';
import { Modal, InputGroup, Input, Button, SelectPicker } from 'rsuite';
import { alertError } from '../../../utils/sweetAlert2';

function Plan() {
  const context = useContext(AppSettings);

  const [searchTerm, setSearchTerm] = useState("");
  const [inputs, setInputs] = useState({
    id: '',
    plan_name: '',
    price: '',
    option: '',
  })

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    context.handleSetAppContentFullHeight(true);
    context.handleSetAppContentClass('p-0 bg-component px-3');

    return () => {
      context.handleSetAppContentFullHeight(false);
      context.handleSetAppContentClass('');
    };
    // eslint-disable-next-line
  }, []);

  const data = [
    { id: 1, plan_name: 'ແຜນ 1', price: '100,000', option: 'A' },
    { id: 2, plan_name: 'ແຜນ 2', price: '200,000', option: 'B' },
    { id: 3, plan_name: 'ແຜນ 3', price: '300,000', option: 'C' },
    { id: 4, plan_name: 'ແຜນ 4', price: '400,000', option: 'D' },
    { id: 5, plan_name: 'ແຜນ 5', price: '500,000', option: 'E' },
    { id: 6, plan_name: 'ແຜນ 6', price: '600,000', option: 'F' },
    { id: 7, plan_name: 'ແຜນ 7', price: '700,000', option: 'G' },
  ];

  const handleEdit = (item) => {
    setInputs({ ...item });
    handleOpen();
  }

  const handleSubmit = () => {
    if (!inputs.plan_name || !inputs.price || !inputs.option) {
      alertError('ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບ');
    } return;

  }
  const filteredData = data.filter((item) =>
    item.plan_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id='content' className="content fs-5">
      <div className='row mb-2'>
        <div className='col-sm-6 px-3 fw-semibold fs-2 mb-2'>ລາຍການພາກ</div>
        <div className='col-sm-6 row'>
          <div className='col-10'>
            <div className="position-relative">
              <input type="text" className="form-control form-control-lg fw-medium ps-35px rounded-3"
                placeholder="ຄົ້ນຫາຊື່..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <button className="btn position-absolute start-0 top-0 shadow-none mt-1">
                <i className="fa fa-search fa-lg"></i>
              </button>
            </div>
          </div>
          <div className='col-2'>
            <button className="btn btn-theme btn-lg d-flex align-items-center rounded-3"
              onClick={handleOpen}>
              <i className='fas fa-plus fs-5' /><span className='d-lg-flex d-none ms-2'>ເພີ່ມ</span>
            </button>
          </div>
        </div>
      </div>
      <div className='shadow rounded-2 p-lg-3'>
        <div className="table-responsive">
          <table className="table table-bordered align-middle table-hover table-sm fs-18px"
            style={{ minWidth: '500px' }}>
            <thead>
              <tr className='bg-gray-200'>
                <th className="text-center">ລຳດັບ</th>
                <th>ຊື່ແຜນ</th>
                <th>ລາຄາ</th>
                <th>ທາງເລຶອກ</th>
                <th className='text-center'>ຈັດການ</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td className="text-center">{index + 1}</td>
                  <td className=' fw-semibold'>{item.plan_name}</td>
                  <td className=' fw-semibold'>{item.price}</td>
                  <td className=' fw-semibold'>{item.option}</td>
                  <td className='text-center'>
                    <button className="btn btn-cyan btn-sm rounded-3 fw-bold"
                      onClick={() => handleEdit(item)}>
                      <i className="fa fa-pen-to-square fs-5 fa-fw"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal size={'xs'} open={open} onClose={handleClose}>
        <Modal.Header>
          <Modal.Title className='text-center py-1'>
            {inputs.id ? 'ແກ້ໄຂຂໍ້ມູນ' : 'ເພິ່ມຂໍ້ມູນ'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className='fs-5'>
          <div className='mb-2'>
            <label className=' form-label'>ທາງເລຶອກ</label>
            <SelectPicker block
              data={[
                { label: "ຟຣີ", value: "free" },
                { label: "ເປັນເດືອນ", value: "monthly" },
                { label: "ເປັນປີ", value: "yearly" },
              ]}
              value={inputs.option || ""} onChange={(val) => setInputs({ ...inputs, option: val })}
              placeholder='ເລືອກoption...'
            />
          </div>
          <div className='mb-2'>
            <label className=' form-label'>ແຜນ</label>
            <InputGroup inside>
              <InputGroup.Addon><i className='fas fa-font-awesome'></i></InputGroup.Addon>
              <Input value={inputs.plan_name} placeholder='ປ້ອນ...'
                onChange={(val) => setInputs({ ...inputs, plan_name: val })} />
            </InputGroup>
          </div>
          <div className='mb-2'>
            <label className=' form-label'>ລາຄາ</label>
            <InputGroup inside>
              <Input value={inputs.price} className='text-end' placeholder='0.00'
                onChange={(val) => setInputs({ ...inputs, price: val })} />
              <InputGroup.Addon>$</InputGroup.Addon>
            </InputGroup>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleSubmit} appearance="primary">
            <i className='fas fa-save me-2'></i>ບັນທຶກ
          </Button>
          <Button onClick={handleClose} appearance="subtle">
            <i className='fas fa-xmark text-red me-2'></i>ຍົກເລີກ
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Plan;