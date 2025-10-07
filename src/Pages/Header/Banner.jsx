import React from 'react';
import appstore from '../../assets/appstore.png'
import playstore from '../../assets/playstore.png'
import hero from '../../assets/hero.png'
import { Link } from 'react-router';
import Trusted from './Trusted';



const Banner = () => {
    return (
        <div className=' text-center pt-13 w-100 md:w-full lg:w-full  mx-auto' >
            <div className='space-y-5 mb-6'>
                <h1 className='text-6xl font-bold inter'>We Build <br /><span className='text-blue-700 '>Productive</span> Apps</h1>
                <p className='text-gray-600' >At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />
                 Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='space-x-3' >
                <Link to="https://play.google.com/store" ><button className='btn'> <img src={playstore} alt="" /> Google Play</button></Link>
                <Link to="https://www.apple.com/app-store/" ><button className='btn'> <img src={appstore} alt="" /> App Store</button></Link>
            </div>
            </div>
          <img src={hero} alt="" className='h-100vh md:h-85 lg:h-85 mx-auto' />     
        </div>
        
    );
};

export default Banner;