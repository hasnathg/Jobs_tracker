import React from 'react';
import { Link } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const NotFound = () => {
    return (
      
      <div>
        <Navbar></Navbar>
          <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white">
                <h1 className="text-6xl font-extrabold text-red-600 mb-4">404</h1>
                <h2 className="text-3xl font-semibold mb-2">Page Not Found 😢</h2>
                <p className="text-gray-600 mb-6">
                  The page you're looking for doesn’t exist or was moved.
                </p>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
                  alt="404 Not Found"
                  className="w-56 mb-6"
                />
                <Link to="/" className="btn btn-primary px-6 py-2 rounded-full">
                  Go Back Home
                </Link>
              </div>
        <Footer></Footer>
      </div>
    );
};

export default NotFound;