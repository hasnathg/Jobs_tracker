import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Outlet } from 'react-router';

const HomeLayout = () => {
    return (
        <div className="flex flex-col min-h-screen px-4">
            {/* Navbar at the top */}
            <header className="h-16 flex-shrink-0">
                <Navbar />
            </header>

            {/* Main content fills the rest */}
            <main className="flex-1 flex flex-col md:flex-row">
                {/* Left sidebar (hidden on small screens) */}
                <section className="hidden md:block md:w-1/6 bg-slate-50 p-4">
                    left
                </section>

                {/* Main content always visible */}
                <section className="w-full md:flex-1 bg-teal-50 p-4">
                    <Outlet />
                </section>

                {/* Right sidebar (hidden on small screens) */}
                <section className="hidden md:block md:w-1/6 bg-slate-50 p-4">
                    right
                </section>
            </main>

            {/* Footer at the bottom */}
            <footer className="h-16 flex-shrink-0">
                <Footer />
            </footer>
        </div>
    );
};


export default HomeLayout;