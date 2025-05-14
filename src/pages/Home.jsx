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
            {/* Hero Section */}
            <div>
                <Hero />
            </div>

            {/* Main Content Layout */}
            <main className="flex-1 flex flex-col md:flex-row">

                {/* Left Sidebar */}
                <section className="hidden md:block md:w-1/6 bg-slate-50 p-4 flex flex-col">
                    <LeftAside />
                </section>

                {/* Main Content Area */}
                <section className="w-full md:flex-1 bg-teal-50 p-4 flex flex-col">
                    <CompanyList />
                </section>

                {/* Right Sidebar */}
                <section className="hidden md:block md:w-1/6 bg-slate-50 p-4 flex flex-col overflow-y-auto">
                    <RightAside />
                </section>
            </main>
            {/* Blogs Section BELOW the 3-column layout */}
            <section className="bg-white p-6">
                <CareerBlogs />
            </section>
        </div>
    );
};

export default Home;