import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const About = () => {
    useEffect(() => {
    document.title = 'About - JobsTracker'; // 👈 dynamic title
  }, []);
    return (
        <div>
            <Navbar></Navbar>
            <div className="p-10 w-11/12">
      <h1 className="text-3xl font-bold">About JobsTracker</h1>
      <p className="mt-4">
        JobsTracker helps users manage and track job applications efficiently.
      </p>
    </div>
            <Footer></Footer>
        </div>
    );
};

export default About;