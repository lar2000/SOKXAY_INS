import React, { useState, useEffect } from "react";
import { Modal, InputGroup, Input, Button, SelectPicker } from 'rsuite';

export default function ListPlan({ open, setOpen, inputs, setInputs }) {

    const [selectedImage, setSelectedImage] = useState(null);
    const [file, setFile] = useState(null);

    const handleClose = () => setOpen(false);
    const Options = [
        { label: 'A', value: 'A' },
        { label: 'B', value: 'B' },
        { label: 'C', value: 'C' },
        { label: 'D', value: 'D' },
        { label: 'E', value: 'E' },
        { label: 'F', value: 'F' },
        { label: 'G', value: 'G' },
    ];
    const plans = [
        { label: 'ແຜນ 1', value: 'ແຜນ 1' },
        { label: 'ແຜນ 2', value: 'ແຜນ 2' },
        { label: 'ແຜນ 3', value: 'ແຜນ 3' },
        { label: 'ແຜນ 4', value: 'ແຜນ 4' },
        { label: 'ແຜນ 5', value: 'ແຜນ 5' },
        { label: 'ແຜນ 6', value: 'ແຜນ 6' },
        { label: 'ແຜນ 7', value: 'ແຜນ 7' },
    ];
    const handleChange = (name, field) => {
        setInputs((prev) => ({
            ...prev,
            [name]: field
        }));
    }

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

    const handleSubmit = () => {
        if (!inputs.full_name || !inputs.price || !inputs.option) {
            alertError('ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບ');
        } return;

    }
    return (
        <Modal size={'md'} open={open} onClose={handleClose}>
            <Modal.Header>
                <Modal.Title className='text-center py-1'>
                    {inputs.id ? 'ແກ້ໄຂຂໍ້ມູນ' : 'ເພິ່ມຂໍ້ມູນ'}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className='fs-5'>
                <div className="row p-0 m-0">
                    <div className="col-sm-12 mb-2">
                        <div className='col-lg-12 col-sm-12 d-flex justify-content-center my-2'>
                            <label htmlFor="imageUpload" style={{ cursor: "pointer" }}>
                                {selectedImage ? (
                                    <img src={selectedImage} className="w-150px h-150px rounded-circle" alt="Upload" />
                                ) : (<i className="far fa-images text-cyan fa-7x"></i>)}
                            </label>
                            <input type="file" id="imageUpload" accept="image/*" className='d-none'
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ທາງເລຶອກ</label>
                        <SelectPicker block data={Options} value={inputs.option || ""} appearance="subtle"
                             onChange={(val) => handleChange('option', val)} placeholder='ເລືອກທາງເລຶອກ...'
                             className="border border-blue rounded-3"
                        />
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ແຜນ</label>
                        <SelectPicker block data={plans} value={inputs.option || ""} appearance="subtle"
                         className="border border-blue rounded-3"
                            onChange={(val) => handleChange('option', val)} placeholder='ເລືອກແຜນ...'
                        />
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ຊື່ຄວາມຄຸ້ມຄອງ</label>
                        <InputGroup inside className="border-blue rounded-3">
                            <InputGroup.Addon><i className='fas fa-font-awesome'></i></InputGroup.Addon>
                            <Input value={inputs.full_name} placeholder='ປ້ອນ...'
                                onChange={(val) => handleChange('full_name', val)} />
                        </InputGroup>
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ລາຄາ</label>
                        <InputGroup inside className="border-blue rounded-3">
                            <Input value={inputs.price} className='text-end' placeholder='0.00'
                                onChange={(val) => handleChange('price', val)} />
                            <InputGroup.Addon>$</InputGroup.Addon>
                        </InputGroup>
                    </div>
                    <div className='col-sm-12 mb-2'>
                        <label className=' form-label'>ໝາຍເຫດ</label>
                        <textarea className="form-control border-blue fs-5" rows="3" 
                        value={inputs.note} onChange={(e) => handleChange('note', e.target.value)} 
                        placeholder="textArea..."/>
                    </div>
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
    );
}