import { Modal, Input, SelectPicker, Button } from "rsuite";
import React, { useState, useEffect } from "react";

function ModalForm({ open, setOpen, activeKey, currentItem, provinces, onSave }) {

    const isProvince = activeKey === 0;

    const [form, setForm] = useState(currentItem || {});

    // โหลดค่าใหม่ทุกครั้งที่ currentItem เปลี่ยน
    useEffect(() => {
        setForm(currentItem || {});
    }, [currentItem]);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        const newData = form.id ? form : { ...form };
        onSave(newData);
        setOpen(false);
    };

    return (
        <Modal open={open} onClose={() => setOpen(false)} size="xs">
            <Modal.Header>
                <Modal.Title className=" text-center py-1">
                    {form?.id
                        ? (isProvince ? "ແກ້ໄຂແຂວງ" : "ແກ້ໄຂເມືອງ")
                        : (isProvince ? "ເພີ່ມແຂວງ" : "ເພີ່ມເມືອງ")}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="fs-5">
                <div className="mb-3">
                    <label className="form-label">ຊື່</label>
                    <Input value={form.name || ""}
                        onChange={(val) => handleChange("name", val)}
                    />
                </div>

                {isProvince ? (
                    <div className="mb-3">
                        <label className="form-label">ພາກ</label>
                        <SelectPicker block
                            data={[
                                { label: "ພາກເໜືອ", value: "north" },
                                { label: "ພາກກາງ", value: "central" },
                                { label: "ພາກໃຕ້", value: "south" },
                            ]}
                            value={form.region || ""} onChange={(val) => handleChange("region", val)}
                        />
                    </div>
                ) : (
                    <div className="mb-3">
                        <label className="form-label">ແຂວງ</label>
                        <SelectPicker block data={provinces.map((p) => ({
                            label: p.name,
                            value: p.id,
                        }))}
                            value={form.province || ""} onChange={(val) => handleChange("province", val)}
                        />
                    </div>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={handleSubmit} appearance="primary">
                    {form?.id ? "ອັບເດດ" : "ບັນທຶກ"}
                </Button>
                <Button onClick={() => setOpen(false)} appearance="subtle">
                    ຍົກເລີກ
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default ModalForm;
