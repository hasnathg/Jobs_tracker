import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const About = () => {
  useEffect(() => {
    document.title = 'About - JobsTracker';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow w-full px-4 sm:px-6 lg:px-8 pt-26 pb-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow-md">
          <h1 className="text-3xl font-bold text-teal-700 text-center">About JobsTracker</h1>
          <p className="mt-4 text-gray-700 text-base leading-relaxed text-justify">
            <strong>JobsTracker</strong> is your personal job application manager — designed to help you stay organized and focused during your job search journey.
            Whether you're applying to internships, full-time roles, or freelance projects, JobsTracker makes it easier to keep track of all your applications in one place.
          </p>
          <p className="mt-3 text-gray-700 text-base leading-relaxed text-justify">
            With features like company tracking, application status updates, and reminders, our tool ensures that you never miss an opportunity or deadline. 
            You can easily view, edit, and manage every job you've applied for — all from a clean and user-friendly dashboard.
          </p>
          <p className="mt-3 text-gray-700 text-base leading-relaxed text-justify">
            Whether you're a student, a recent graduate, or a professional seeking new opportunities, JobsTracker is built to simplify your job search experience.
          </p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
