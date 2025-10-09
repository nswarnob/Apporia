import React from 'react';
import Navbar from '../../Pages/Header/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../Pages/Footer/Footer';
import { ToastContainer } from 'react-toastify';
import Spinner from '../Spinner/Spinner';

const Root = () => {
 
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading"

    return (
        <div className='max-w-[1280px] mx-auto bg-[#f5f5f5]'>
            <Navbar></Navbar>
            <div className='min-h-screen'>
             {isLoading && (
                    <Spinner></Spinner>
                )}
             
                <Outlet></Outlet>
            </div>
            <Footer></Footer>        
            <ToastContainer></ToastContainer>     
        </div>
    );
};

export default Root;    