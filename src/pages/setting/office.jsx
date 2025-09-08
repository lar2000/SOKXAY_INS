import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/imgs/LOGO-Life Insurance.jpg'
import validateInput from '../../utils/validate';
import { Input, InputGroup } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';

function Office() {
	const [selectedImage, setSelectedImage] = useState(logo);
	const [errors, setErrors] = useState({});
	const [getData, setData] = useState({
		com_uuid: '1234567890',
		com_logo: logo,
		com_name_la: 'ບໍລິສັດ ໂຊກໄຊ ປະກັນຊີວິດ ຈໍາກັດຜູ້ດຽວ',
		com_name_eng: 'Sokxay Life Insurance Sole Co,.Ltd',
		com_address_la: 'ທາດຫຼວງກາງ, ເມືອງໄຊເສດຖາ, ນະຄອນຫຼວງວຽງຈັນ',
		com_address_eng: 'Thadluangkang Village, Xaysettha District, Vientiane Capital Lao PDR',
		home_number: '12',
		phoneNumber: '(20) 367 892 48 + (20) 367 892 48',
	})

	const [inputs, setInputs] = useState({
		com_name_la: '',
		com_name_eng: '',
		com_address_la: '',
		com_address_eng: '',
		home_number: '',
		phoneNumber: '',
	});

	const handleFileChange = (e) => {
		if (e.target.files && e.target.files[0]) {
			const file = e.target.files[0];
			const imageUrl = URL.createObjectURL(file);
			setSelectedImage(imageUrl);
		}
	};
	const handleEdit = () => {
		setInputs({
			com_uuid: getData.com_uuid,
			com_logo: getData.com_logo,
			com_name_la: getData.com_name_la,
			com_name_eng: getData.com_name_eng,
			com_address_la: getData.com_address_la,
			com_address_eng: getData.com_address_eng,
			home_number: getData.home_number,
			phoneNumber: getData.phoneNumber,
		})
	}

	const handleChange = (field, value) => {
		setInputs((prev) => ({
			...prev,
			[field]: value
		}));
	};

	const schema = {
		com_name_la: "⚠ ກະລຸນາປ້ອນຊື່(ລາວ)",
		com_name_eng: "⚠ Please enter name (Eng)",
		com_address_la: "⚠ ກະລຸນາປ້ອນທີ່ຢູ່ (ລາວ)",
		com_address_eng: "⚠ Please enter address (Eng)",
		home_number: "⚠ ກະລຸນາປ້ອນເຮືອນເລກທີ",
		phoneNumber: "⚠ ກະລຸນາປ້ອນເບີໂທ"
	};
	
	const handleSubmit = () => {
		const isValid = validateInput(inputs, schema, setErrors);
		if (!isValid) return;
		try {

		} catch (error) {

		}
	}

	return (
		<>
			<div className="profile">
				<div className="profile-header rounded-2">
					<div className="profile-header-cover"></div>
					<div className="profile-header-content">
						<div className="profile-header-img">
							<img src={getData.com_logo} alt="" />
						</div>
						<div className="profile-header-info">
							<h4 className="mt-4 mb-1">{getData.com_name_la}</h4>
							<p className="fs-5 mb-2">{getData.com_name_eng}</p>
							{/* <a className="btn btn-xs btn-default me-2">
								<i className='fas fa-upload me-1'></i>ອັບໂຫຼດຮູບ
							</a>
							<a className="btn btn-xs btn-success"><i className='fas fa-save me-2'></i>ບັນທຶກ</a> */}
						</div>
					</div>
					<ul className="profile-header-tab nav nav-tabs" role="tablist">
						<li className="nav-item" role="presentation">
							<div className="nav-link fw-medium fs-4"
								data-bs-toggle="tab" aria-selected="true" role="tab">ລາຍລະອຽດຂໍ້ມູນບໍລິສັດ
							</div>
						</li>
					</ul>
				</div>
			</div>
			<div className="profile-content bg-white rounded-2 mt-2">
				<div className="tab-content p-0">
					<div className="" id="profile-location">
						<div className="table-responsive form-inline">
							<table className="table table-profile align-middle fs-5">
								<tbody>
									<tr>
										<td className="field">ທີ່ຢູ່ (ລາວ):</td>
										<td>{getData.com_address_la}</td>
									</tr>
									<tr className="highlight">
										<td className="field">ທີ່ຢູ່ (ອັງກິດ):</td>
										<td>{getData.com_address_eng}</td>
									</tr>
									<tr className="highlight">
										<td className="field">ເຮືອນເລກທີ:</td>
										<td>{getData.home_number}</td>
									</tr>
									<tr className="highlight">
										<td className="field">ເບີໂທລະສັບ:</td>
										<td><i className="fa fa-mobile fa-lg me-5px"></i>{getData.phoneNumber}</td>
									</tr>
								</tbody>
							</table>
							<div className='d-flex justify-content-center'>
								<button type="submit" className="btn btn-success fs-5 w-150px m-1"
									data-bs-toggle="modal" data-bs-target="#officeModal"
									onClick={handleEdit}>
									<i className='fas fa-edit me-2'></i>ແກ້ໄຂຂໍ້ມູນ</button>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* ===========================Modal================================= */}

			<div className="modal modal-message fade" id="officeModal">
				<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header d-flex justify-content-center mt-3">
							<label htmlFor="imageUpload" style={{ cursor: "pointer" }}>
								<img src={selectedImage} className="w-150px h-150px" alt="Upload" />
							</label>
							<input type="file" id="imageUpload" accept="image/*" className='d-none'
								onChange={handleFileChange}
							/>
						</div>
						<div className="modal-body border shadow-lg rounded-4">
							<div className='row fs-5 mx-4'>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ຊື່ບໍລິສັດ(ລາວ)</label>
									<Input size='lg' className={`bg-gray-100 ${errors.com_name_la ? 'border-red' : 'border-blue'}`}
										value={inputs.com_name_la} placeholder={errors.com_name_la ? schema.com_name_la : 'ປ້ອນຊື່'}
										onChange={(val) => handleChange("com_name_la", val)} />
								</div>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ຊື່ບໍລິສັດ(ອັງກິດ)</label>
									<Input size='lg' className='border-blue bg-gray-100'
										value={inputs.com_name_eng}
										onChange={(val) => handleChange("com_name_eng", val)} />
								</div>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ທີ່ຢູ່(ລາວ)</label>
									<InputGroup inside size='lg' block className='border-blue bg-gray-100'>
										<InputGroup.Addon>
											<i className='fas fa-location-dot' />
										</InputGroup.Addon>
										<Input className='bg-gray-100' value={inputs.com_address_la}
											onChange={(val) => handleChange('com_address_la', val)} />
									</InputGroup>
								</div>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ທີ່ຢູ່(ອັງກິດ)</label>
									<InputGroup inside size='lg' block className='border-blue bg-gray-100'>
										<InputGroup.Addon>
											<i className='fas fa-location-dot' />
										</InputGroup.Addon>
										<Input className='bg-gray-100' value={inputs.com_address_eng}
											onChange={(val) => handleChange('com_address_eng', val)} />
									</InputGroup>
								</div>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ເຮືອນເລກທີ</label>
									<Input size='lg' className='border-blue bg-gray-100'
										value={inputs.home_number}
										onChange={(val) => handleChange('home_number', val)} />
								</div>
								<div className="col-sm-6 mb-3">
									<label className="form-label">ເບີໂທລະສັບ</label>
									<InputGroup inside size='lg' block className='border-blue bg-gray-100'>
										<InputGroup.Addon>
											<i className='fas fa-phone' />
										</InputGroup.Addon>
										<Input className='bg-gray-100' value={inputs.phoneNumber}
											onChange={(val) => handleChange('phoneNumber', val)} />
									</InputGroup>
								</div>
							</div>
						</div>
						<div className="modal-footer d-flex justify-content-center my-2">
							<button className="btn btn-lg btn-white fw-medium w-150px fs-5" data-bs-dismiss="modal">ຍົກເລີກ</button>
							<button className="btn btn-lg btn-success fw-medium w-150px fs-5"
								onClick={handleSubmit}>ບັນທຶກ</button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Office;