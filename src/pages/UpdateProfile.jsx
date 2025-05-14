import React, { useContext, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const UpdateProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUser({ displayName: name, photoURL })
      .then(() => {
        toast.success("Profile updated!");
        navigate("/my-profile");
      })
      .catch(() => {
        toast.error("Update failed");
      });
  };

  return (
    <div>
        <Navbar></Navbar>
        <div className="min-h-screen flex justify-center items-center bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-center">Update Profile</h2>
        <form onSubmit={handleUpdate} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Name"
            className="input input-bordered"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Photo URL"
            className="input input-bordered"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            required
          />
          <button className="btn btn-primary mt-2" type="submit">
            Update Information
          </button>
        </form>
      </div>
    </div>
        <Footer></Footer>
    </div>
  );
};

export default UpdateProfile;
