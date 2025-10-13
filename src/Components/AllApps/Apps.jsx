import React from 'react';
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import { formatDownloads } from '../../Utility/formatDownloads';
import { Link } from 'react-router';
const Apps = ({data}) => {
    const {image, title, downloads, ratingAvg,id} = data
    return (
        
            <Link to={`/appdetails/${id}`} >
            <div className='mx-auto w-50 md:w-72 lg:w-full p-3 rounded-md  bg-white space-y-2'>
            <img src={image} alt="" className='rounded-lg h-auto md:w-full lg:w-full w-60' />
            <h1 className='text-xl font-bold text-center'>{title}</h1>
            <div className='flex justify-between' > 
                <div className='flex items-center gap-2'><img src={downloadImg} alt="total downloads" className='h-5'/> <p>{formatDownloads(downloads)}</p> </div>
                <div className='flex items-center gap-2'><img src={ratingImg} alt="ratings" className='h-5' /> <p>{ratingAvg}</p> </div>
            </div>
        </div>
            </Link>
    
    );
};

export default Apps;