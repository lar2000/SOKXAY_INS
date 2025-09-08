import React, { useEffect, useContext, useState } from "react";
import { AppSettings } from "../../../config/app-settings.jsx";
import { Nav } from "rsuite";
import ModalForm from "./proDistModal.jsx";
import "../../../../public/assets/location.css"; // css file

function Location() {
  const context = useContext(AppSettings);
  const key = localStorage.getItem("activeKey");
  const [searchPro, setSearchPro] = useState("");
  const [searchDist, setSearchDist] = useState("");
  const [activeKey, setActiveKey] = useState(key ? parseInt(key) : 0);
  const [direction, setDirection] = useState("forward"); // new state
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [currentItem, setCurrentItem] = useState(null)

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  var handleTableHeight = function () {

    var targetHeight = window.innerHeight - document.getElementById('table0').getBoundingClientRect().top;
    document.getElementById('table0').style.height = targetHeight + 'px';

    var targetHeight = window.innerHeight - document.getElementById('table1').getBoundingClientRect().top;
    document.getElementById('table1').style.height = targetHeight + 'px';
  };

  useEffect(() => {
    context.handleSetAppContentFullHeight(true);
    context.handleSetAppContentClass('p-0 px-3');
    handleTableHeight();

    return () => {
      context.handleSetAppContentFullHeight(false);
      context.handleSetAppContentClass("");
    };
    // eslint-disable-next-line
  }, []);

  const handleSelect = (key) => {
    if (key > activeKey) {
      setDirection("forward");
    } else {
      setDirection("backward");
    }
    setActiveKey(key);
    localStorage.setItem("activeKey", key);
  };

  const handleAdd = () => {
    setCurrentItem(
      activeKey === 0
        ? { id: "", name: "", region: "" }
        : { id: "", name: "", province: "" }
    );
    setOpen(true);
  };

  // Edit
  const handleEdit = (item) => {
    setCurrentItem(item);
    setOpen(true);
  };


  const provinceData = [
    { id: 1, name: "ວຽງຈັນ", region: "ສາຂາ/ພາກ ສະຫວັນນະເຂດ" },
    { id: 2, name: "ຫຼວງນ້ຳທາ", region: "ສາຂາ/ພາກ ສະຫວັນນະເຂດ" },
    { id: 3, name: "ອັດຕະປື", region: "ສາຂາ/ພາກ ສະຫວັນນະເຂດ" },
    { id: 4, name: "ໄຊສົມບູນ", region: "ສາຂາ/ພາກ ສະຫວັນນະເຂດ" },
    { id: 5, name: "ເຊກອນ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 6, name: "ບໍ່ແກ້ວ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 7, name: "ຫົວພັນ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 8, name: "ສາລະວັນ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 9, name: "ຈຳປາສັກ", region: "ສາຂາ/ພາກ ໄຊສົມບູນ" },
    { id: 10, name: "ເຊດຖາ", region: "ສາຂາ/ພາກ ໄຊສົມບູນ" },
    { id: 11, name: "ນ້ຳໝາ", region: "ສາຂາ/ພາກ ໄຊສົມບູນ" },
    { id: 12, name: "ບໍລິຄຳໄຊ", region: "ສາຂາ/ພາກ ໄຊສົມບູນ" },
    { id: 13, name: "ສະຫວັນນະເຂດ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 14, name: "ອຸດົມໄຊ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 15, name: "ໄຊຍະບູລີ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 16, name: "ນາຄໍາ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 17, name: "ບໍລິຄຳໄຊ", region: "ສາຂາ/ພາກ ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 18, name: "ຫຼວງພຣະບາງ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 19, name: "ເຊີນ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 20, name: "ແຂວງນານ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 21, name: "ແຂວງໄຊສົມບູນ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 22, name: "ບໍລິຄຳໄຊ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 23, name: "ຫຼວງນ້ຳທາ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 24, name: "ເຊກອນ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 25, name: "ໄຊຍະບູລີ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 26, name: "ຫົວພັນ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
    { id: 27, name: "ອຸດົມໄຊ", region: "ສາຂາ/ພາກ ຫຼວງພະບາງ" },
  ];

  const districtData = [
    { id: 1, name: "ເມືອງວຽງຈັນ", province: "ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 2, name: "ເມືອງໄຊ", province: "ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 3, name: "ເມືອງນານ", province: "ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 4, name: "ເມືອງໄຊເໜືອ", province: "ສະຫວັນນະເຂດ" },
    { id: 5, name: "ເມືອງໄຊໃຕ້", province: "ນະຄອນຫຼວງວຽງຈັນ" },
    { id: 6, name: "ເມືອງຫຼວງ", province: "ສະຫວັນນະເຂດ" },
    { id: 7, name: "ເມືອງຫຼວງ", province: "ສະຫວັນນະເຂດ" },
    { id: 8, name: "ເມືອງໄຊ", province: "ໄຊສົມບູນ" },
    { id: 9, name: "ເມືອງໄຊເໜືອ", province: "ໄຊສົມບູນ" },
    { id: 10, name: "ເມືອງໄຊໃຕ້", province: "ໄຊສົມບູນ" },
    { id: 11, name: "ເມືອງຫຼວງ", province: "ໄຊສົມບູນ" },
    { id: 12, name: "ເມືອງຫຼວງ", province: "ໄຊສົມບູນ" },
    { id: 13, name: "ເມືອງນານ", province: "ໄຊສົມບູນ" },
    { id: 14, name: "ເມືອງໄຊ", province: "ໄຊສົມບູນ" },
    { id: 15, name: "ເມືອງໄຊເໜືອ", province: "ໄຊສົມບູນ" },
    { id: 16, name: "ເມືອງໄຊໃຕ້", province: "ໄຊສົມບູນ" },
    { id: 17, name: "ເມືອງຫຼວງ", province: "ໄຊສົມບູນ" },
    { id: 18, name: "ເມືອງນານ", province: "ໄຊສົມບູນ" },
    { id: 19, name: "ເມືອງໄຊ", province: "ໄຊສົມບູນ" },
    { id: 20, name: "ເມືອງໄຊເໜືອ", province: "ໄຊສົມບູນ" },
    { id: 21, name: "ເມືອງໄຊໃຕ້", province: "ໄຊສົມບູນ" },
    { id: 22, name: "ເມືອງຫຼວງ", province: "ໄຊສົມບູນ" },
    { id: 23, name: "ເມືອງຫຼວງ", province: "ໄຊສົມບູນ" },
    { id: 24, name: "ເມືອງນານ", province: "ໄຊສົມບູນ" },
    { id: 25, name: "ເມືອງໄຊ", province: "ໄຊສົມບູນ" },
    { id: 26, name: "ເມືອງໄຊເໜືອ", province: "ໄຊສົມບູນ" },
    { id: 27, name: "ເມືອງໄຊໃຕ້", province: "ໄຊສົມບູນ" },
  ];

  const handleSave = (item) => {
    if (activeKey === 0) {
      if (provinces.find((p) => p.id === item.id)) {
        // edit
        setProvinces(provinces.map((p) => (p.id === item.id ? item : p)));
      } else {
        // add
        setProvinces([...provinces, item]);
      }
    } else {
      if (districts.find((d) => d.id === item.id)) {
        setDistricts(districts.map((d) => (d.id === item.id ? item : d)));
      } else {
        setDistricts([...districts, item]);
      }
    }
  };

  const filteredPro = provinceData.filter((item) =>
    item.name.toLowerCase().includes(searchPro.toLowerCase()) ||
    item.region.toLowerCase().includes(searchPro.toLowerCase())
  );

  const filteredDist = districtData.filter((item) =>
    item.name.toLowerCase().includes(searchDist.toLowerCase()) ||
    item.province.toLowerCase().includes(searchDist.toLowerCase())
  );

  return (
    <div className="fs-5 m-0 p-0">
      <div className="bg-white shadow rounded-2 fs-4 fw-bold px-1 pt-2 mb-1">
        <Nav appearance="subtle" justified activeKey={activeKey} onSelect={handleSelect}>
          <Nav.Item eventKey={0}>ລາຍການແຂວງ</Nav.Item>
          <Nav.Item eventKey={1}>ລາຍການເມືອງ</Nav.Item>
        </Nav>
      </div>
      <div className="panel border position-relative fs-4">
        <div
          className={`tab-location bg-white ${activeKey === 0 ? "active" : ""} ${direction}`}
        >
          <div className="app-content-padding shadow border px-4 pe-5 py-2">
            <div className="row">
              <div className="col-lg-8 fw-bold mb-2 fs-2">ລາຍການແຂວງ</div>
              <div className="row col-lg-4">
                <div className="col-10">
                  <div className="position-relative">
                    <input type="text" className="form-control form-control-lg fw-medium ps-35px rounded-3"
                      placeholder="ຄົ້ນຫາຊື່..." value={searchPro} onChange={(e) => setSearchPro(e.target.value)} />
                    <button className="btn position-absolute start-0 top-0 shadow-none mt-1">
                      <i className="fa fa-search fa-lg"></i>
                    </button>
                  </div>
                </div>
                <div className="col-2">
                  <button className="btn d-flex align-items-center btn-success btn-lg"
                    onClick={handleAdd}>
                    <i className="fa fa-plus-circle me-2"></i>ເພີ່ມ
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="table-responsive" id="table0">
            <table className="table table-hover table-bordered table-py-5px table-thead-sticky">
              <thead>
                <tr className="bg-gray-200">
                  <th className="text-center">ລຳດັບ</th>
                  <th>ຊື່ແຂວງ</th>
                  <th>ຊື່ພາກ</th>
                  <th className="text-center">ຈັດການ</th>
                </tr>
              </thead>
              <tbody>
                {filteredPro.map((province, index) => (
                  <tr key={province.id}>
                    <td className="text-center">{index + 1}</td>
                    <td>{province.name}</td>
                    <td>{province.region}</td>
                    <td className="text-center">
                      <button className="btn btn-success btn-sm fw-medium rounded-3 me-2"
                       onClick={() => handleEdit(province)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-danger btn-sm fw-medium rounded-3">
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={`tab-location bg-white ${activeKey === 1 ? "active" : ""} ${direction}`}
        >
          <div className="app-content-padding shadow border px-4 pe-5 py-2">
            <div className="row">
              <div className="col-sm-8 fw-bold mb-2 fs-2">ລາຍການເມືອງ</div>
              <div className="row col-sm-4">
                <div className="col-10">
                  <div className="position-relative">
                    <input type="text" className="form-control form-control-lg fw-medium ps-35px rounded-3"
                      placeholder="ຄົ້ນຫາຊື່..." value={searchDist} onChange={(e) => setSearchDist(e.target.value)} />
                    <button className="btn position-absolute start-0 top-0 shadow-none mt-1">
                      <i className="fa fa-search fa-lg"></i>
                    </button>
                  </div>
                </div>
                <div className="col-2">
                  <button className="btn d-flex align-items-center btn-success btn-lg"
                    onClick={handleAdd}>
                    <i className="fa fa-plus-circle me-2"></i>ເພີ່ມ
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="table-responsive" id="table1">
            <table className="table table-hover table-bordered table-py-5px table-thead-sticky">
              <thead>
                <tr className="bg-gray-200">
                  <th className="text-center">ລຳດັບ</th>
                  <th>ຊື່ເມືອງ</th>
                  <th>ຊື່ແຂວງ</th>
                  <th className="text-center">ຈັດການ</th>
                </tr>
              </thead>
              <tbody>
                {filteredDist.map((district, index) => (
                  <tr key={district.id}>
                    <td className="text-center">{index + 1}</td>
                    <td>{district.name}</td>
                    <td>{district.province}</td>
                    <td className="text-center">
                      <button className="btn btn-success btn-sm fw-medium rounded-3 me-2"
                       onClick={() => handleEdit(district)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-danger btn-sm fw-medium rounded-3">
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ModalForm
        open={open} setOpen={setOpen} provinces={provinces}
        activeKey={activeKey} currentItem={currentItem} onSave={handleSave}
      />
    </div>
  );
}

export default Location;