import React, { useState, useEffect } from "react";
import { Modal, InputGroup, Input, Button, ButtonGroup, SelectPicker, Whisper, Popover, Dropdown } from 'rsuite';
import numeral from 'numeral';

const renderMenu = (props, ref, setSelected) => {
    const months = [{value: 1, label: 'ເດືອນ'}, {value: 2, label: 'ປີ'}];
    const handleSelect = (eventKey, event) => {
        props.onClose?.(); // close popover
        setSelected(event.target.innerText); // set button label
    };
    return (
        <Popover ref={ref} {...props} full>
            <Dropdown.Menu onSelect={handleSelect}>
                {months.map((m) => (
                    <Dropdown.Item key={m.value} eventKey={m.value}>{m.label}</Dropdown.Item>
                ))}

            </Dropdown.Menu>
        </Popover>
    );
};

export default function Replacement({ open, setOpen, inputs, setInputs }) {

    const [selectedImage, setSelectedImage] = useState(null);
    const [startItem, setStartItem] = useState("ເດືອນ");
    const [endItem, setEndItem] = useState("ເດືອນ");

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
                    {inputs.id ? 'ແກ້ໄຂສິນທົດແທນ' : 'ເພິ່ມສິນທົດແທນ'}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className='fs-5 px-4'>
                <div className="row p-0 m-0">
                    <div className="col-sm-12 mb-2">
                        <label className=' form-label'>ໄລຍະເວລາຂອງການເຂົ້າປະກັນ</label>
                        <Input value={inputs.duration} className="border-blue rounded-3"
                            onChange={(val) => handleChange('duration', val)} />
                    </div>
                    <div className="col-sm-12 row border rounded-4 my-3 py-3">
                        <div className="text-center fw-semibold fs-3 mb-3">ສິນທົດແທນກໍລະນີເສຍຊີວິດຈະໄດ້ຮັບ</div>
                        <div className='col-sm-4 mb-2'>
                            <label className=' form-label'>ແຜນ 1</label>
                            <Input value={inputs.plan_fk1 ? numeral(inputs.plan_fk1).format(0, 0) : ''}
                                onChange={(val) => {
                                    const raw = val.replace(/,/g, "");
                                    handleChange("plan_fk1", raw === "" || isNaN(raw) ? "" : Number(raw));
                                }}
                                className="text-end border border-blue rounded-3" placeholder='0.00'
                            />
                        </div>
                        <div className='col-sm-4 mb-2'>
                            <label className=' form-label'>ແຜນ 2</label>
                            <Input value={inputs.plan_fk2 ? numeral(inputs.plan_fk2).format(0, 0) : ''}
                                onChange={(val) => {
                                    const raw = val.replace(/,/g, "");
                                    handleChange("plan_fk2", raw === "" || isNaN(raw) ? "" : Number(raw));
                                }}
                                className="text-end border border-blue rounded-3" placeholder='0.00'
                            />
                        </div>
                        <div className='col-sm-4 mb-2'>
                            <label className=' form-label'>ແຜນ 3</label>
                            <Input value={inputs.plan_fk3 ? numeral(inputs.plan_fk3).format(0, 0) : ''}
                                onChange={(val) => {
                                    const raw = val.replace(/,/g, "");
                                    handleChange("plan_fk3", raw === "" || isNaN(raw) ? "" : Number(raw));
                                }}
                                className="text-end border border-blue rounded-3" placeholder='0.00'
                            />
                        </div>
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ເດືອນເລີ່ມຕົ້ນ</label>
                        <InputGroup className="border-blue rounded-3">
                            <Input value={inputs.start_date} className='text-end' placeholder='0.00'
                                onChange={(val) => handleChange('start_date', val)} />
                            <InputGroup.Button className="p-0">
                                <ButtonGroup>
                                    <Button className=" fw-bold">{startItem}</Button>
                                    <Whisper placement="bottomStart" trigger="click"
                                        speaker={(props, ref) => renderMenu(props, ref, setStartItem)}>
                                        <Button appearance="subtle" className="h-35px">
                                            <i className="fas fa-chevron-down" />
                                        </Button>
                                    </Whisper>
                                </ButtonGroup>
                            </InputGroup.Button>
                        </InputGroup>
                    </div>
                    <div className='col-sm-6 mb-2'>
                        <label className=' form-label'>ເດືອນສິ້ນສຸດ</label>
                        <InputGroup className="border-blue rounded-3">
                            <Input value={inputs.end_date} className='text-end' placeholder='0.00'
                                onChange={(val) => handleChange('end_date', val)} />
                            <InputGroup.Button className="p-0">
                                <ButtonGroup>
                                    <Button className="fw-bold">{endItem}</Button>
                                    <Whisper placement="bottomStart" trigger="click"
                                        speaker={(props, ref) => renderMenu(props, ref, setEndItem)}>
                                        <Button appearance="subtle" className="h-35px">
                                            <i className="fas fa-chevron-down" />
                                        </Button>
                                    </Whisper>
                                </ButtonGroup>
                            </InputGroup.Button>
                        </InputGroup>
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