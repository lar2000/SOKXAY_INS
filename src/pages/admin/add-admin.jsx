import React, { useState, useEffect, useContext } from 'react';
import { Toggle } from 'rsuite';
import { AppSettings } from './../../config/app-settings';
import Pagination from './../../utils/pagination';
import { alertSuccess, alertError } from './../../utils/sweetAlert2';
import AdminModal from './adminForm';

function AddAdmin() {

    const [currentPage, setCurrentPage] = useState(1);
    const [length, setLength] = useState(30); // items per page
    const [searchTerm, setSearchTerm] = useState("");
    const [inputs, setInputs] = useState({
        user_code: '',
        full_name: '',
        userName: '',
        password: '',
        approved: '',
        status: '',
        authority: '',
    })

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);

    const context = useContext(AppSettings);
    var handleTableHeight = function () {
        var targetHeight = window.innerHeight - document.getElementById('table').getBoundingClientRect().top;

        document.getElementById('table').style.height = targetHeight + 'px';
    };

    const mockData = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        user_code: "LI0825-010" + (i + 1),
        full_name: "ນາງ ບົວຄໍາ ພົມມະພອນ" + (i + 1),
        userName: `userName ${i + 1}`,
        password: "**********",
        status: "Status " + (i + 1),
        approved: 1,
        authority: 0 // 👉 ສະຫຼັບ 1,0
    }));
    const [data, setData] = useState(mockData);


    useEffect(() => {
        context.handleSetAppContentFullHeight(true);
        context.handleSetAppContentClass('p-0 bg-component px-3');
        handleTableHeight();

        return () => {
            context.handleSetAppContentFullHeight(false);
            context.handleSetAppContentClass('');
        };
    }, []);

    const handleChangeAuthority = (id, newValue) => {
        setData(prev =>
            prev.map(item =>
                item.id === id ? { ...item, authority: newValue } : item
            )
        );
        setInputs(prev =>
            prev.id === id ? { ...prev, authority: newValue } : prev
        );
    };

    const handleEdit = (item) => {
        setInputs({
            user_code: item.user_code || '',
            full_name: item.full_name || '',
            userName: item.userName || '',
            password: item.password || '',
            approved: item.approved || '',
            status: item.status || '',
            authority: item.authority || '',
        });

        setOpen(true); // open your modal
    };

    const updateAuthority = (id) => {
        try {
            const response = { id }; // await axios.put('/api/endpoint', { id, authority: newValue });
            if (response.status === 200 || response.status === 'success') {
                alertSuccess('Update authority successfully');
            }
            // Update was successful, update the local state
        } catch (error) {
            alertError('Failed to update authority');
        }
    };

    const filteredData = data.filter(item =>
        item.user_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.userName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const startIndex = (currentPage - 1) * length;
    const endIndex = startIndex + length;
    const currentData = filteredData.slice(startIndex, endIndex);

    return (
        <div className="h-100 py-0 my-0">
            <div className="app-content-padding px-2 pb-3 pt-0">
                <div className="d-lg-flex mb-lg-3 mb-2">
                    <h1 className="page-header mb-2 flex-1">ຂໍ້ມູນຕົວແທນຂາຍປະກັນ</h1>
                    <span className="d-flex align-items-center">
                        <div className="position-relative me-2">
                            <input type="text" className="form-control form-control-lg pe-5 w-300px rounded-3"
                                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." />
                            <button className="btn position-absolute btn-lg end-0 top-0 shadow-none">
                                <i className="fa fa-search fa-lg"></i>
                            </button>
                        </div>
                        <button className="btn btn-success btn-lg d-flex me-2"
                            // data-bs-toggle="modal" data-bs-target="#modalAgent"
                            onClick={handleOpen}
                        >
                            <i className="fas fa-plus d-flex me-lg-2 align-items-center" />
                            <span className='d-lg-flex d-none'>ເພິ່ມຂໍ້ມູນ</span>
                        </button>
                    </span>
                    {/* <span className='d-lg-flex d-none'>
                        <button className="btn btn-success d-flex align-items-center rounded-3">
                            <i className="fas fa-cloud-arrow-up me-2" />
                            Export Excel
                        </button>
                    </span> */}
                </div>
                <div className="d-lg-flex align-items-center mb-n2">
                    <div className="d-lg-flex d-none align-items-center text-nowrap">
                        <select value={length} className="form-select form-select-lg ms-2 h-30px py-0 ps-2 pe-30px"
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
                        {data.length} results found
                    </div>
                    <ul className="pagination pagination-sm mb-0 ms-auto justify-content-center">
                        <Pagination total={data.length} length={length}
                            currentPage={currentPage} setCurrentPage={setCurrentPage} />
                    </ul>
                </div>
            </div>
            <div className="table-responsive mt-2" id="table">
                <table className="table table-thead-sticky table-tfoot-sticky table-bordered align-middle table-px-10px table-py-6px table-hover table-sm text-nowrap fs-16px">
                    <thead className='z-1'>
                        <tr className='shadow'>
                            <th>No.</th>
                            <th>ລະຫັດ</th>
                            <th>ຊື່ຕົວແທນ/ພະນັກງານ</th>
                            <th>ຊື່ເຂົ້າໃຊ້ລະບົບ</th>
                            <th>ລະຫັດຜ່ານ</th>
                            <th>ສະຖານະ</th>
                            <th>ສິດອະນຸມັດສັນຍາ</th>
                            <th className='text-center'>ສິດໃຊ້ລະບົບ</th>
                            <th>ຈັດການ</th>
                        </tr>
                    </thead>
                    <tbody className='z-0'>
                        {currentData.map((item, index) => (
                            <tr key={item.id}>
                                <td className='text-end'>{startIndex + index + 1}</td>
                                <td>{item.user_code}</td>
                                <td>{item.full_name}</td>
                                <td>{item.userName}</td>
                                <td>{item.password}</td>
                                <td>{item.status}</td>
                                <td className='text-center'>
                                    {item.approved === 0 ? (
                                        <span className="badge text-green bg-green-100 rounded-4 d-inline-flex align-items-center fs-5">
                                            <i className="fa fa-circle-check fa-fw me-2"></i> ມີສິດ
                                        </span>
                                    ) : (
                                        <span className="badge text-red bg-red-100 rounded-4 d-inline-flex align-items-center fs-5">
                                            <i className="fa fa-circle-xmark fa-fw me-2"></i> ບໍ່ມີສິດ
                                        </span>
                                    )}
                                </td>
                                <td className='text-center'>
                                    <Toggle color="green" checkedChildren="ມີສິດ" unCheckedChildren="ບໍ່ມີສິດ"
                                        checked={item.authority === 1}
                                        onChange={(val) => handleChangeAuthority(item.id, val ? 1 : 0)}
                                    />
                                </td>

                                <td className=' d-flex justify-content-around'>
                                    <div className="btn btn-default dropdown-toggle rounded-pill me-1 mb-1" data-bs-toggle="dropdown" >
                                        <i className="fas fa-ellipsis-vertical"></i>
                                        <div className="dropdown-menu dropdown-menu-end">
                                            <button className="dropdown-item btn btn-default text-blue fs-16px"
                                                onClick={() => handleEdit(item)}>
                                                <span className="d-flex align-items-center">
                                                    <i className="fa fa-pen-to-square"></i>
                                                    <span className='ms-2'>ແກ້ໄຂ</span>
                                                </span>
                                            </button>
                                            <button className="dropdown-item btn btn-default fs-16px"
                                            >
                                                <span className="d-flex align-items-center">
                                                    <i className="fa fa-eye"></i>
                                                    <span className='ms-2'>view</span>
                                                </span>
                                            </button>
                                            <button className="dropdown-item btn btn-default text-danger fs-16px"
                                            >
                                                <span className="d-flex align-items-center">
                                                    <i className="fa fa-trash"></i>
                                                    <span className='ms-2'>Action 2</span>
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* ======================Modal-Form===================================== */}

            <AdminModal inputs={inputs} setInputs={setInputs}
                open={open} setOpen={setOpen} />

        </div>
    );
}

export default AddAdmin;