import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Outlet, useNavigate, useNavigation } from 'react-router';
import Hero from '../components/Hero/Hero';
import Loading from '../pages/Loading';

const HomeLayout = () => {
    const {state}= useNavigation();
    return (
        <div className="flex flex-col min-h-screen px-4">
            <header className="h-16 flex-shrink-0">
                <Navbar />
                
            </header>

            {import.meta.env.VITE_name}
            

           
            <main className="flex-1 flex flex-col md:flex-row">
            <section className="w-full md:flex-1 bg-teal-50 p-4">
                   {state=="loading"? <Loading></Loading>: <Outlet />} 
                </section>
            </main>

            
            <footer className="h-16 flex-shrink-0">
                <Footer />
            </footer>
        </div>
    );
};


export default HomeLayout;