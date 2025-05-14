import React, { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import { Link } from 'react-router';
import CompanyList from './CompanyList';
import { Helmet } from 'react-helmet-async';
import LeftAside from '../components/LeftAside/LeftAside';
import RightAside from '../components/RightAside/RightAside';
import CareerBlogs from '../components/CareerBlogs/CareerBlogs';

const Home = () => {
    useEffect(() => {
    document.title = 'Home - JobsTracker'; 
  }, []);

    return (
   <div className="min-h-screen flex flex-col">
            <div className='bg-teal-50 border-teal-300 rounded-sm shadow-sm mx-1 md:mx-3 mt-2 mb-4 p-2'>
                <Hero />
            </div>

           
            <main className="flex-1 flex flex-col md:flex-row">
  
  <section className="hidden md:block md:w-1/6 bg-slate-50 p-4 flex flex-col">
    <LeftAside />
  </section>


  <section className="w-full md:flex-1 bg-teal-50 p-4 flex flex-col">
    <CompanyList />
  </section>

 
  <section className="hidden md:block md:w-1/6 bg-slate-50 p-4 flex flex-col overflow-y-auto">
    <RightAside />
  </section>

  {/* Left Sidebar for small screens */}
  <section className="block md:hidden bg-slate-50 p-4">
    <LeftAside />
  </section>

  {/* Right Sidebar for small screens */}
  <section className="block md:hidden bg-slate-50 p-4">
    <RightAside />
  </section>
</main>
         
            <section className="bg-white p-6">
                <CareerBlogs />
            </section>
        </div>
    );
};

export default Home;