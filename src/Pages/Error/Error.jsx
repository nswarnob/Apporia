import React from 'react';
import errorImg from '../../assets/error-404.png'
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='mx-auto w-90 mt-15'>
            <img src={errorImg}  alt="" />
            <div className='mt-10 text-center space-y-3'>
                <h1 className='font-bold text-3xl'>Oops, page not found!</h1>
                <p className='text-gray-500'>The page you are looking for is not available.</p>
                <Link to='/'><button className='btn btn-primary'>Go Back!</button></Link>
            </div>
        </div>
    );
};

export default Error;