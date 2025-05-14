import React from 'react';
import { Link } from 'react-router';

const LeftAside = () => {
    return (
        <div className=''>
           <aside className="bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 border-b pb-2 pt-22">How It Works</h2>
      <ol className="space-y-4 text-sm">
        <li className="flex items-start gap-2">
          <span className="text-teal-600 font-bold">1.</span>
          <div>
            <strong className="block">Register</strong>
            <span>Create an account to get started.</span>
          </div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-teal-600 font-bold">2.</span>
          <div>
            <strong className="block">Login</strong>
            <span>Access your dashboard and saved jobs.</span>
          </div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-teal-600 font-bold">3.</span>
          <div>
            <strong className="block">Browse Companies</strong>
            <span>View company profiles and job openings.</span>
          </div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-teal-600 font-bold">4.</span>
          <div>
            <strong className="block">View Job Details</strong>
            <span>Check job requirements and responsibilities.</span>
          </div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-teal-600 font-bold">5.</span>
          <div>
            <strong className="block">Apply</strong>
            <span>Click “Apply” to go to the company website.</span>
          </div>
        </li>
      </ol>
      <div className="mt-6 text-center pb-18">
        <Link to="/auth/register" className="btn btn-outline btn-sm w-full">
          Get Started
        </Link>
      </div>
    </aside>
  
        </div>
    );
};

export default LeftAside;