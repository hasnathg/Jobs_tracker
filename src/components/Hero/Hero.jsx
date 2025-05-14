import React from 'react';

const Hero = () => {
    return (
        <div className="hero bg-base-200 py-10">
        <div className="hero-content flex-col lg:flex-row-reverse gap-64">
          {/* <img className="max-w-sm rounded-lg shadow-2xl" src="/hero.JPG" alt="hero" /> */}
          <img 
  className="max-w-full sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg rounded-lg shadow-2xl" 
  src="/hero.JPG" 
  alt="hero" 
/>
          <div>
            <h1 className="text-5xl font-bold">Welcome to JobTracker!</h1>
            <p className="py-6">
            Your one-stop solution to track job applications and explore opportunities..
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    );
};

export default Hero;