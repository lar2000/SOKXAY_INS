import React, { useState} from 'react';
import { Modal, DatePicker, Input, InputGroup, SelectPicker, Button } from 'rsuite'
import 'rsuite/dist/rsuite.min.css';
import validateInput from '../../../utils/validate';

export default function AgentModal({inputs, setInputs, open, setOpen }) {

      const [selectedImage, setSelectedImage] = useState(null);
      const [file, setFile] = useState(null);
      const [errors, setErrors] = useState({});
      const handleClose = () => setOpen(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        if (selectedFile) {
            const reader = new FileReader();
            reader.onloadend = () => setSelectedImage(reader.result);
            reader.readAsDataURL(selectedFile);
        }
        console.log("logo: ", selectedImage)
    };

    const handleChange = (field, value) => {
        setInputs((prev) => ({
            ...prev,
            [field]: value
        }));
        console.log('value: ', value)
    };

    const schema = {
        agent_id: "⚠ ກະລຸນາປ້ອນລະຫັດ",
        full_name: "⚠ ກະລຸນາປ້ອນຊື່",
        phoneNumber: "⚠ ກະລຸນາປ້ອນເບີໂທ",
        province: "⚠ ກະລຸນາເລືອກແຂວງ",
        district: "⚠ ກະລຸນາເລືອກເມືອງ",
        village: "⚠ ກະລຸນາປ້ອນບ້ານ",
        bank_fk: "⚠ ກະລຸນາເລືອກທະນາຄານ",
        channel_fk: '⚠ ກະລຸນາເລືອກ',
        account_id: "⚠ ກະລຸນາປ້ອນເລກບັນຊີ",
        account_name: "⚠ ກະລຸນາປ້ອນຊື່ບັນຊີ",

        f_commision: "⚠ ກະລຸນາປ້ອນ...",
        next_commision: "⚠ ກະລຸນາປ້ອນຄ່ານາຍຫນ້າ",
        tax: "⚠ ກະລຸນາປ້ອນ...",
    };

    const validateFields = {
        agent_id: inputs.agent_id,
        full_name: inputs.full_name,
        phoneNumber: inputs.phoneNumber,
        province: inputs.province,
        district: inputs.district,
        village: inputs.village,
        bank_fk: inputs.bank_fk,
        channel_fk: inputs.channel_fk,
        account_id: inputs.account_id,
        account_name: inputs.account_name,
        f_commision: inputs.f_commision,
        next_commision: inputs.next_commision,
        tax: inputs.tax,
    };

    const handleSubmit = () => {
        const isValid = validateInput(validateFields, schema, setErrors);
        if (!isValid) return;
        try {

        } catch (error) {

        }
    }
    return (
        <Modal backdrop={'static'} keyboard={false} open={open} onClose={handleClose} size={'full'}>
            <Modal.Header>
                <Modal.Title className='text-center fs-2 py-1'>ຂໍ້ມູນຕົວແທນຂາຍ</Modal.Title>
            </Modal.Header>
            <Modal.Body className='p-4'>
                <div className='row mx-3'>
                    <div className='row col-lg-3 col-sm-4 d-flex align-items-center mb-lg-3 mb-sm-2'>
                        <div className='col-lg-12 col-sm-12 d-flex justify-content-center mb-2'>
                            <label htmlFor="imageUpload" style={{ cursor: "pointer" }}>
                                {selectedImage ? (
                                    <img src={selectedImage} className="w-150px h-150px" alt="Upload" />
                                ) : (<i className="far fa-images text-cyan fa-6x"></i>)}
                                {!selectedImage && (<small>ຮູບພາບ</small>)}
                            </label>
                            <input type="file" id="imageUpload" accept="image/*" className='d-none'
                                onChange={handleFileChange}
                            />
                        </div>
                        <div className='col-lg-12 col-sm-12 d-flex justify-content-center'>
                            <label htmlFor="imageUpload" style={{ cursor: "pointer" }}>
                                {selectedImage ? (
                                    <img src={selectedImage} className="w-150px h-150px" alt="Upload" />
                                ) : (<i className="fas fa-file-invoice text-cyan fa-6x"></i>)}
                                {!selectedImage && (<small>ເອກະສານແນບ</small>)}
                            </label>
                            <input type="file" id="imageUpload" accept="image/*" className='d-none'
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
                    <div className='row col-lg-9 col-sm-8 fs-5'>
                        <div className="col-lg-3 col-sm-6 mb-2">
                            <label className="form-label">ລະຫັດຕົວແທນ<span className='text-red'> *</span></label>
                            <Input className={`bg-gray-100 ${errors.agent_id ? 'border-red' : 'border-blue'}`}
                                value={inputs.agent_id} placeholder={errors.agent_id || 'ປ້ອນລະຫັດ'}
                                onChange={(val) => handleChange("agent_id", val)} />
                        </div>
                        <div className="col-lg-5 col-sm-6 mb-2">
                            <label className="form-label">ຊື່ ແລະ ນາມສະກຸນ<span className='text-red'> *</span></label>
                            <Input className={`bg-gray-100 ${errors.full_name ? 'border-red' : 'border-blue'}`}
                                value={inputs.full_name} onChange={(val) => handleChange("full_name", val)}
                                placeholder={errors.full_name || 'ປ້ອນຊື່ ແລະ ນາມສະກຸນ'} />
                        </div>
                        <div className="col-lg-4 col-sm-6 mb-2">
                            <label className="form-label">ເບີໂທລະສັບ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.phoneNumber ? 'border-red' : 'border-blue'}`}>
                                <InputGroup.Addon>
                                    <i className='fas fa-phone' />
                                </InputGroup.Addon>
                                <Input className={`bg-gray-100 ${errors.phoneNumber ? 'border-red' : ''}`}
                                    value={inputs.phoneNumber} placeholder={errors.phoneNumber || 'ປ້ອນເບີໂທລະສັບ'}
                                    onChange={(val) => handleChange('phoneNumber', val)} />
                            </InputGroup>
                        </div>
                        <div className="col-lg-3 col-sm-6 mb-2">
                            <label className="form-label">ວັນເດືອນປີເກີດ</label>
                            <DatePicker oneTap block placeholder={errors.birthday || 'ເລຶອກວັນເກີດ'}
                                className={`bg-gray-100 border rounded-3 ${errors.birthday ? 'border-red' : 'border-blue'}`}
                                value={inputs.birthday} onChange={(val) => handleChange('birthday', val)} />
                        </div>
                        <div className="col-lg-3 col-sm-6 mb-2">
                            <label className="form-label">ເລກບັດປະຈຳຕົວ</label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.card_id ? 'border-red' : 'border-blue'}`}>
                                <InputGroup.Addon>
                                    <i className='fas fa-id-card' />
                                </InputGroup.Addon>
                                <Input className={`bg-gray-100 ${errors.card_id ? 'border-red' : ''}`}
                                    value={inputs.card_id} placeholder={errors.card_id || 'ປ້ອນເລກບັນຊີ'}
                                    onChange={(val) => handleChange('card_id', val)} />
                            </InputGroup>
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ອີເມວ໌</label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.email ? 'border-red' : 'border-blue'}`}>
                                <InputGroup.Addon>
                                    <i className='fas fa-envelope' />
                                </InputGroup.Addon>
                                <Input className={`bg-gray-100 ${errors.email ? 'border-red' : ''}`}
                                    value={inputs.email} placeholder={errors.email || 'ປ້ອນອີເມວ໌'}
                                    onChange={(val) => handleChange('email', val)} />
                            </InputGroup>
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ແຂວງ<span className='text-red'> *</span></label>
                            <SelectPicker block placeholder={errors.province || 'ເລຶອກແຂວງ'}
                                className={`bg-gray-100 border rounded-3 ${errors.province ? 'border-red' : 'border-blue'}`}
                                value={inputs.province} onChange={(val) => handleChange('province', val)} />
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ເມືອງ<span className='text-red'> *</span></label>
                            <SelectPicker block placeholder={errors.district || 'ເລຶອກເມືອງ'}
                                className={`bg-gray-100 border rounded-3 ${errors.district ? 'border-red' : 'border-blue'}`}
                                value={inputs.district} onChange={(val) => handleChange('district', val)} />
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ບ້ານ<span className='text-red'> *</span></label>
                            <Input className={`bg-gray-100 ${errors.village ? 'border-red' : 'border-blue'}`}
                                value={inputs.village} placeholder={errors.village || 'ປ້ອນບ້ານ'}
                                onChange={(val) => handleChange('village', val)} />
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ທະນະຄານ<span className='text-red'> *</span></label>
                            <SelectPicker block placeholder={errors.bank_fk || 'ເລຶອກທະນະຄານ'}
                                className={`bg-gray-100 border rounded-3 ${errors.bank_fk ? 'border-red' : 'border-blue'}`}
                                value={inputs.bank_fk} onChange={(val) => handleChange('bank_fk', val)} />
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">Channel<span className='text-red'> *</span></label>
                            <SelectPicker block placeholder={errors.channel_fk || 'ເລຶອກ'}
                                className={`bg-gray-100 border rounded-3 ${errors.channel_fk ? 'border-red' : 'border-blue'}`}
                                value={inputs.channel_fk} onChange={(val) => handleChange('channel_fk', val)} />
                        </div>
                        <div className="col-lg-6 col-sm-6 mb-2">
                            <label className="form-label">ຊື່ບັນຊີ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.account_name ? 'border-red' : 'border-blue'}`}>
                                <InputGroup.Addon>
                                    <i className='fas fa-money-check' />
                                </InputGroup.Addon>
                                <Input className={`bg-gray-100 ${errors.account_name ? 'border-red' : ''}`}
                                    value={inputs.account_name} placeholder={errors.account_name || 'ປ້ອນຊື່ບັນຊີ'}
                                    onChange={(val) => handleChange('account_name', val)} />
                            </InputGroup>
                        </div>
                        <div className="col-lg-12 col-sm-12 mb-2">
                            <label className="form-label">ເລກບັນຊີ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.account_id ? 'border-red' : 'border-blue'}`}>
                                <InputGroup.Addon>
                                    <i className='fas fa-credit-card' />
                                </InputGroup.Addon>
                                <Input className={`bg-gray-100 ${errors.account_id ? 'border-red' : ''}`}
                                    value={inputs.account_id} placeholder={errors.account_id || 'ປ້ອນເລກບັນຊີ'}
                                    onChange={(val) => handleChange('account_id', val)} />
                            </InputGroup>
                        </div>
                        <div className="col-lg-4 col-sm-4 mb-2">
                            <label className="form-label">% ຂາຍເດືອນແລກ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.f_commision ? 'border-red' : 'border-blue'}`}>
                                <Input className={`bg-gray-100 text-end ${errors.f_commision ? 'border-red' : ''}`}
                                    value={inputs.f_commision} placeholder={errors.f_commision || '0'}
                                    onChange={(val) => handleChange('f_commision', val)} />
                                <InputGroup.Addon>
                                    <i className='fas fa-percent' />
                                </InputGroup.Addon>
                            </InputGroup>
                        </div>
                        <div className="col-lg-4 col-sm-4 mb-2">
                            <label className="form-label">% ຂາຍເດືອນຕໍ່ໄປ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.next_commision ? 'border-red' : 'border-blue'}`}>
                                <Input className={`bg-gray-100 text-end ${errors.next_commision ? 'border-red' : ''}`}
                                    value={inputs.next_commision} placeholder={errors.next_commision || '0'}
                                    onChange={(val) => handleChange('f_commision', val)} />
                                <InputGroup.Addon>
                                    <i className='fas fa-percent' />
                                </InputGroup.Addon>
                            </InputGroup>
                        </div>
                        <div className="col-lg-4 col-sm-4 mb-2">
                            <label className="form-label">% ຫັກອາກອນ<span className='text-red'> *</span></label>
                            <InputGroup inside block className={`bg-gray-100 ${errors.tax ? 'border-red' : 'border-blue'}`}>
                                <Input className={`bg-gray-100 text-end ${errors.tax ? 'border-red' : ''}`}
                                    value={inputs.tax} placeholder={errors.tax || '0'}
                                    onChange={(val) => handleChange('tax', val)} />
                                <InputGroup.Addon>
                                    <i className='fas fa-percent' />
                                </InputGroup.Addon>
                            </InputGroup>
                        </div>
                    </div>
                </div>

            </Modal.Body>
            <Modal.Footer>
                <Button onClick={handleSubmit} appearance="primary">
                    <i className='fas fa-save me-2'></i>ບັນທຶກ
                </Button>
                <Button onClick={handleClose} className='btn btn-default'>
                    <i className='fas fa-xmark text-red me-2'></i>ຍົກເລີກ
                </Button>
            </Modal.Footer>
        </Modal>
    )
}