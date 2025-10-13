import React, { useState } from 'react';
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import reviewImg from '../../assets/icon-review.png'
import { useLoaderData, useParams } from 'react-router';
import { formatDownloads } from '../../Utility/formatDownloads';
import RatingChart from '../Ratings/RatingChart';
import { toast } from 'react-toastify';

const AppDetails = () => {
    const {id} = useParams()
    const Data = useLoaderData();
    const allData = Data
    const singleData = allData.find(s=> String(s.id) === id)
    
const {image, title,downloads, ratingAvg, companyName, reviews, size, ratings, description} = singleData
 
const [click, setClick] = useState(false);
  

const handleInstall = (title) => {
  setClick(true);

  const installmentData = JSON.parse(localStorage.getItem("installedApps"));
  let updatedData = [];

  if (installmentData) {
    const isDuplicate = installmentData.find((s) => s.id === singleData.id);
    if (isDuplicate) return toast.warning("Already Installed!");
 

    updatedData = [...installmentData, singleData];
       toast.success(`Installed ${title} Successfully!`);
  } else {
    updatedData.push(singleData)
  }
  localStorage.setItem("installedApps", JSON.stringify(updatedData));
};



    return (
        <div className='md:p-15 p-5'>
            <div className='flex items-center justify-center md:gap-10 gap-6 mb-10' >
           <div className='h-60 w-80'>
            <img src={image} className='shadow-md' alt="" />
           </div>
           <div className=' space-y-6'>
             <div>
                 <h1 className='font-bold text-3xl' >{title} </h1>
              <p>Powered By <span className='text-blue-900' >{companyName}</span> </p>
             </div>
              <hr className='border-gray-400' />


              <div className='flex space-x-10' >
               <div>
                <img className='h-7' src={downloadImg} alt="" />
                <p>Downloads</p>
                <h1 className='font-bold text-2xl' >{formatDownloads(downloads)}</h1>
               </div>
                <div>
                <img className='h-7' src={ratingImg} alt="" />
                <p>Average Ratings</p>
                <h1 className='font-bold text-2xl' >{ratingAvg} </h1>
               </div>
                <div>
                <img className='h-7' src={reviewImg} alt="" />
                <p>Total Reviews</p>
                <h1 className='font-bold text-2xl' > {reviews} </h1>
               </div>

              </div>
                <button className='btn btn-primary' onClick={()=>handleInstall(title)} disabled={click} > {click? 'Installed': `Install Now ${size}MB`} </button>     
           </div>
    
        </div>
           <hr className='border-gray-400' />

    <div>
      <RatingChart ratings={ratings} ></RatingChart>
    </div>

    <div>
      <h1 className='font-bold text-xl'>Description</h1>
      <p> {description} Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam ratione commodi deserunt quas! In temporibus adipisci, quas blanditiis ullam ut similique repellendus cumque ea iusto modi omnis a molestias eveniet non explicabo veritatis id sequi necessitatibus vitae itaque. Est natus porro quas tenetur laudantium, perferendis necessitatibus numquam pariatur eveniet exercitationem inventore quae eius error enim recusandae, dolorem magni velit incidunt repellendus iste hic ad iusto nisi! Voluptatem molestiae saepe esse. Doloremque, distinctio! Pariatur labore quia maxime autem quae tempore quas nemo repudiandae, eligendi voluptatem neque quasi mollitia porro unde voluptas. </p>  </div>

        </div>
    );
};

export default AppDetails;