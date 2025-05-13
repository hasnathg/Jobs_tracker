import React, { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="min-h-screen flex justify-center items-center bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <div className="flex flex-col items-center">
          <img
            src={user?.photoURL || "https://i.ibb.co/MBtjqXQ/user.png"}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mb-4"
          />
          <h2 className="text-xl font-bold">{user?.displayName || "No Name"}</h2>
          <p className="text-sm text-gray-500">{user?.email}</p>
          {/* Optional */}
          <p className="mt-2 text-xs text-gray-400">User ID: {user?.uid}</p>
        </div>
      </div>
    </div>
    );
};

export default Profile;