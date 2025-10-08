import React from 'react';
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import { formatDownloads } from '../../Utility/formatDownloads';
const Apps = ({data}) => {
    console.log(data)
    const {image, title, downloads, ratingAvg} = data
    return (
        
            <div className='mx-auto p-3 rounded-md  bg-white space-y-2'>
            <img src={image} alt="" className='rounded-lg' />
            <h1 className='text-xl font-bold text-center'>{title}</h1>
            <div className='flex justify-between' > 
                <div className='flex items-center gap-2'><img src={downloadImg} alt="total downloads" className='h-5'/> <p>{formatDownloads(downloads)}</p> </div>
                <div className='flex items-center gap-2'><img src={ratingImg} alt="ratings" className='h-5' /> <p>{ratingAvg}</p> </div>
            </div>
        </div>
    
    );
};

export default Apps;