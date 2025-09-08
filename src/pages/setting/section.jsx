import React, { useEffect, useContext, useState } from 'react';
import { AppSettings } from '../../config/app-settings';
import { Modal, InputGroup, Input, Button } from 'rsuite';
import { alertError } from '../../utils/sweetAlert2';

function Section() {
	const context = useContext(AppSettings);

	const [searchTerm, setSearchTerm] = useState("");
	const [inputs, setInputs] = useState({
		id: '',
		name: '',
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

	const data = [
		{ id: 1, name: 'ສາຂາ/ຫຼວງພະບາງ' },
		{ id: 2, name: 'ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ' },
		{ id: 3, name: 'ສາຂາ/ສະຫວັນນະເຂດ' },
		{ id: 4, name: 'ສາຂາ/ບໍລິຄຳໄຊ' },
		{ id: 5, name: 'ສາຂາ/ຈຳປາສັກ' },
		{ id: 6, name: 'ສາຂາ/ຊຽງຂວາງ' },
		{ id: 7, name: 'ສາຂາ/ໄຊຍະບຄລີ' },
	];

	const handleEdit = (item) => {
		setInputs({ ...item });
		handleOpen();
	}

	const handleSubmit = () => {
		if (!inputs.name) {
			alertError('ກະລຸນາປ້ອນຊື່ພາກ');
		} return;

	}
	const filteredData = data.filter((item) =>
		item.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	return (
		<div id='content' className="content fs-5">
			<div className='row mb-3'>
				<div className='col-sm-6 px-5 fw-semibold fs-2 mb-2'>ລາຍການພາກ</div>
				<div className='col-sm-6 row'>
					<div className='col-8'>
						<div className="position-relative">
							<input type="text" className="form-control form-control-lg fw-medium ps-35px rounded-3"
								placeholder="ຄົ້ນຫາຊື່..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
							<button className="btn position-absolute start-0 top-0 shadow-none mt-1">
								<i className="fa fa-search fa-lg"></i>
							</button>
						</div>
					</div>
					<div className='col-4'>
						<button className="btn btn-theme btn-lg d-flex align-items-center pe-3 rounded-3"
							onClick={handleOpen}>
							<i className='fas fa-plus me-2' />ເພີມໃໝ່
						</button>
					</div>
				</div>
			</div>
			<div className="table-responsive shadow rounded-2" id='table'>
				<table className="table table-thead-sticky table-tfoot-sticky align-middle table-hover fs-18px">
					<thead>
						<tr className="highlight">
							<th className="text-center">ລຳດັບ</th>
							<th>ຊື່ພາກ / ສາຂາ</th>
							<th className='text-center'>ຈັດການ</th>
						</tr>
					</thead>
					<tbody>
						{filteredData.map((item, index) => (
							<tr key={item.id} className="highlight">
								<td className="text-center rs-text-bold">{index + 1}</td>
								<td className=' fw-semibold w-lg-600px'>{item.name}</td>
								<td className='text-center'>
									<button className="btn bg-default btn-xs text-blue fw-medium rounded-3 fs-5"
										onClick={() => handleEdit(item)}>
										<span className="d-flex align-items-center">
											<i className="fa fa-pen-to-square fs-5"></i>
											<span className="d-lg-flex d-none ms-2">ແກ້ໄຂ</span>
										</span>
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<Modal size={'xs'} open={open} onClose={handleClose}>
				<Modal.Header>
					<Modal.Title className='text-center py-1'>
						{inputs.id ? 'ແກ້ໄຂຂໍ້ມູນ' : 'ເພິ່ມຂໍ້ມູນ'}
					</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<InputGroup inside>
						<InputGroup.Addon><i className='fas fa-address-card'></i></InputGroup.Addon>
						<Input value={inputs.name} placeholder='ປ້ອນຊື່ພາກ...'
							onChange={(val) => setInputs({ ...inputs, name: val })} />
					</InputGroup>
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

export default Section;
