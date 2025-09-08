import React, { useState } from 'react';
import { Modal, Input, InputGroup, SelectPicker, Button, RadioGroup, Radio } from 'rsuite'
import 'rsuite/dist/rsuite.min.css';
import validateInput from './../../utils/validate';

export default function AdminModal({ inputs, setInputs, open, setOpen }) {

    const [errors, setErrors] = useState({});
    const handleClose = () => {
        setInputs({
            userName: '',
            password: '',
            full_name: '',
            status: '',
            approved: '',
            channel: '',
            authority: 0
        });
        setOpen(false);
    }

    const handleChange = (field, value) => {
        setInputs((prev) => ({
            ...prev,
            [field]: value
        }));
        console.log('value: ', value)
    };

    const schema = {
        full_name: "⚠ ກະລຸນາປ້ອນຊື່",
        userName: "⚠ ກະລຸນາປ້ອນເບີໂທ",
        password: "⚠ ກະລຸນາປ້ອນລະຫັດຜ່ານ",
        status: "⚠ ກະລຸນາເລືອກແຂວງ",
        approved: "⚠ ກະລຸນາເລືອກເມືອງ",
        channel: "⚠ ກະລຸນາເລືອກ..."
    };

    const validateFields = {
        full_name: inputs.full_name,
        userName: inputs.userName,
        password: inputs.password,
        status: inputs.status,
        approved: inputs.approved,
        channel: inputs.channel,
        authority: inputs.authority,
    };

    const handleSubmit = () => {
        const isValid = validateInput(validateFields, schema, setErrors);
        if (!isValid) return;
        try {

        } catch (error) {

        }
    }

    const approvedData = [
        { label: 'ອະນຸມັດ', value: '1' },
        { label: 'ບໍ່ອະນຸມັດ', value: '0' }
    ];
    const statusData = [
        { label: 'Agency', value: '1' },
        { label: 'Admin', value: '0' }
    ];

    return (
        <Modal backdrop={'static'} keyboard={false} open={open} onClose={handleClose} size={'md'}>
            <Modal.Header>
                <Modal.Title className='text-center fs-2 py-1'>ຂໍ້ມູນຕົວແທນຂາຍ</Modal.Title>
            </Modal.Header>
            <Modal.Body className='p-4 fs-5'>
                <div className='row mx-3'>
                    <div className="col-lg-6 col-sm-6 mb-2">
                        <label className="form-label">ອີເມວ໌ ຫຼື ຊື່ຜູ້ໃຊ້<span className='text-red'> *</span></label>
                        <InputGroup inside block className={`bg-gray-100 ${errors.userName ? 'border-red' : 'border-blue'}`}>
                            <InputGroup.Addon>
                                <i className='fas fa-address-card' />
                            </InputGroup.Addon>
                            <Input className={`bg-gray-100 ${errors.userName ? 'border-red' : ''}`}
                                value={inputs.userName} placeholder={errors.userName || 'ປ້ອນເບີໂທລະສັບ'}
                                onChange={(val) => handleChange('userName', val)} />
                        </InputGroup>
                    </div>
                    <div className="col-lg-6 col-sm-6 mb-2">
                        <label className="form-label">ລະຫັດຜ່ານ<span className='text-red'> *</span></label>
                        <InputGroup inside block className={`bg-gray-100 ${errors.password ? 'border-red' : 'border-blue'}`}>
                            <InputGroup.Addon>
                                <i className='fas fa-key' />
                            </InputGroup.Addon>
                            <Input className={`bg-gray-100 ${errors.password ? 'border-red' : ''}`}
                                value={inputs.password} placeholder={errors.password || 'ປ້ອນລະຫັດຜ່ານ'}
                                onChange={(val) => handleChange('password', val)} />
                        </InputGroup>
                    </div>
                    <div className="col-lg-6 col-sm-6 mb-2">
                        <label className="form-label">ສະຖານະ<span className='text-red'> *</span></label>
                        <SelectPicker block data={statusData} placeholder={errors.status || 'ເລຶອກສະຖານະ'}
                            className={`bg-gray-100 border rounded-3 ${errors.status ? 'border-red' : 'border-blue'}`}
                            value={inputs.status} onChange={(val) => handleChange('status', val)} />
                    </div>
                    <div className="col-lg-6 col-sm-6 mb-2">
                        <label className="form-label">ສິດອະນຸມັດສັນຍາ<span className='text-red'> *</span></label>
                        <SelectPicker block data={approvedData} placeholder={errors.approved || 'ເລຶອກສິດ'}
                            className={`bg-gray-100 border rounded-3 ${errors.approved ? 'border-red' : 'border-blue'}`}
                            value={inputs.approved} onChange={(val) => handleChange('approved', val)} />
                    </div>
                    <div className="col-lg-6 col-sm-6 mb-2">
                        <label className="form-label">channel<span className='text-red'> *</span></label>
                        <SelectPicker block placeholder={errors.channel || 'ເລຶອກ...'}
                            className={`bg-gray-100 border rounded-3 ${errors.channel ? 'border-red' : 'border-blue'}`}
                            value={inputs.channel} onChange={(val) => handleChange('channel', val)} />
                    </div>
                    <div className='col-lg-6 col-sm-6 mb-2'>
                        <label className='form-label'>ສິດເຂົ້າໃຊ້ລະບົບ</label>
                        <RadioGroup name="radio-group-inline" inline defaultValue={0}
                        value={Number(inputs.authority)} onChange={(val) => handleChange('authority', Number(val))}>
                            <Radio value={1}>ມີສິດ</Radio>
                            <Radio value={0}>ບໍ່ມີສິດ</Radio>
                        </RadioGroup>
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