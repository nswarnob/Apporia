import React from 'react';
import Navbar from '../../Pages/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Pages/Footer/Footer';
import { ToastContainer } from 'react-toastify';
const root = () => {
    return (
        <div className='max-w-[1280px] mx-auto bg-[#f5f5f5]'>
            <Navbar></Navbar>
            <div className='min-h-screen'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>        
            <ToastContainer></ToastContainer>     
        </div>
    );
};

export default root;    