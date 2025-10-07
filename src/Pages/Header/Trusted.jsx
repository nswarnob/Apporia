import React from 'react';

const Trusted = () => {
    return (
        <div className='bg-blue-900 text-white md:px-30 py-10 md:py-20 text-center'>
            <h1 className='text-xl md:text-4xl lg:text-4xl font-bold inter'>Trusted By Millions, Built For You</h1>
            <div className='flex items-center justify-center md:justify-around mt-10 flex-col md:flex-row lg:flex-row space-y-8 md:space-y-0 lg:space-y-0'>
                <div className='space-y-2'>
                <p>Total Downloads</p>
                <h2 className='font-bold text-4xl inter'>29.6M</h2>
                <p>21% More Than Last Month</p>
            </div>
             <div className='space-y-2'>
                <p>Total Reviews</p>
                <h2 className='font-bold text-4xl inter'>906K</h2>
                <p>46% More Than Last Month</p>
            </div>
             <div className='space-y-2'>
                <p>Active Apps</p>
                <h2 className='font-bold text-4xl inter'>29.6M</h2>
                <p>31 More Will Launch</p>
            </div>
            </div>
          </div>
    );
};

export default Trusted;