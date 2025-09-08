import React, { useEffect, useContext, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AppSettings } from './config/app-settings';
import logo from '../src/assets/imgs/Sokxay.jpg'
import bg from '../src/assets/imgs/sky.jpg'

function Login() {
    const context = useContext(AppSettings);
    const [redirect, setRedirect] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        setRedirect(true);
    };

    useEffect(() => {
        context.handleSetAppSidebarNone(true);
        context.handleSetAppHeaderNone(true);
        context.handleSetAppContentClass('p-0');

        return function cleanUp() {
            context.handleSetAppSidebarNone(false);
            context.handleSetAppHeaderNone(false);
            context.handleSetAppContentClass('');
        };

        // eslint-disable-next-line
    }, []);

    if (redirect) {
        return <Navigate to='/home' />;
    }

    return (
        <>
            <div className="login login-v2 fw-bold bg-blue">
                <div className="login-cover">
                    <div className="login-cover-img"
                        style={{ backgroundImage: `url(${bg})` }}

                    ></div>
                    <div className="login-cover-bg"></div>
                </div>

                <div className="login-container">
                    <div className='d-flex justify-content-center mb-2'>
                        <img src={logo} className='w-100px rounded-circle'/>
                        {/* <i className='far fa-circle-user text-cyan fs-80px'></i> */}
                    </div>
                    <h3 className='d-flex justify-content-center text-black mb-2'>
                        ໂຊກໄຊ ປະກັນຊີວິດ
                    </h3>
                    <div className="login-header">
                        <div className="brand">
                            <div className=" d-flex align-items-center text-black-400">
                                <i className='fas fa-circle-user text-success fs-44px me-2'></i>
                            <span className='fw-bold fs-4'>ຍິນດີຕ້ອນຮັບ ເຂົ້າສູ່ລະບົບ</span>
                            </div>
                        </div>
                        <div className="icon">
                            <i className="fa fa-lock text-gray"></i>
                        </div>
                    </div>

                    <div className="login-content">
                        <form onSubmit={handleSubmit}>
                            <div className="input-group input-group-lg border border-blue rounded-3 mb-20px">
                                <div className="input-group-text">
                                    <i className='fas fa-user my-1 fs-3' />
                                </div>
                                <input type="text" className="form-control border bg-gray-300 rounded-2" placeholder="Username" />
                            </div>
                            <div className="input-group input-group-lg border border-blue rounded-3 mb-20px">
                                <div className="input-group-text">
                                    <i className='fas fa-key my-1 fs-3' />
                                </div>
                                <input type="text" className="form-control border bg-gray-300 rounded-2" placeholder="Username" />
                            </div>
                            <div className="mb-20px">
                                <button type="submit" className="btn btn-theme d-block w-100 h-45px btn-lg">Sign me in</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;