import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Outlet } from 'react-router';

const HomeLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
        <section className="left">left</section>
        <section className="main">
            <Outlet></Outlet>
        </section>
        <section className="right">right</section>
        <Footer></Footer>
        </div>
    );
};

export default HomeLayout;