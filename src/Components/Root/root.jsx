import React from 'react';
import Navbar from '../../Pages/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Pages/Footer/Footer';

const root = () => {
    return (
        <div className='max-w-[1280px] mx-auto bg-[#f5f5f5]'>
            <Navbar></Navbar>
            <div className='min-h-screen'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>             
        </div>
    );
};

export default root;    