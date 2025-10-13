import React from 'react';
import loadingImg from '../../assets/logo.png'
const Spinner = () => {
    return (
      <div className='flex justify-center items-center h-screen'>
                        <img 
                            src={loadingImg} 
                            className='w-40 h-40 animate-spin ' 
                            alt="Loading..." 
                        />
                    </div>
    );
};

export default Spinner;

