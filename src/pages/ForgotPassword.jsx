import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
// import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';


const ForgotPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  // Pre-fill the email if passed from Login
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
    document.title = 'Reset Password - JobsTracker';
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    try {
      await resetPassword(email);
      toast.success('Password reset email sent');
      window.location.href = 'https://mail.google.com'; // Redirect to Gmail
    } catch (error) {
      toast.error('Failed to send reset email');
    }
  };

  return (
<div>
    <Navbar></Navbar>

    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shadow-xl p-6">
        <h2 className="text-2xl font-semibold text-center">Reset Password</h2>
        <form onSubmit={handleSubmit} className="mt-4">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-neutral mt-4 w-full">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>

    <Footer></Footer>
</div>
  );
};

export default ForgotPassword;
