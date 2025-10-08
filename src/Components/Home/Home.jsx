import React from 'react';
import Banner from '../../Pages/Header/Banner';
import Trusted from '../../Pages/Header/Trusted';
import { useLoaderData } from 'react-router';
import Apps from '../AllApps/Apps';



const Home = () => {
  const Data = useLoaderData();

    return (
        <div >
            <Banner></Banner>
              <Trusted></Trusted>

              <div className='p-10 text-center' >
                <h1 className='text-3xl font-medium inter' >Trending Apps</h1>
                <p className='text-gray-500 mt-2' >Explore All Trending Apps on the Market developed by us</p>
              </div>
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-y-3' >
                {
                    Data.map(data=> <Apps key={data.id} data={data} ></Apps> )
                }
              </div>
        </div>
    );
};

export default Home;