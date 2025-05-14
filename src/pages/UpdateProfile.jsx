import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const UpdateProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading state to true when update starts

    try {
      // Update user profile
      await updateUser({ displayName: name, photoURL: photoURL });

      // If profile update is successful, show success message
      toast.success("Profile updated successfully!");

      // Navigate to the profile page after successful update
      navigate("/my-profile");
    } catch (error) {
      // Handle error if update fails
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false); // Turn off loading after process ends
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold text-center mb-4">Update Profile</h2>
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label className="label">Name</label>
            <input
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="form-group mt-4">
            <label className="label">Photo URL</label>
            <input
              type="text"
              className="input"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="Enter photo URL"
              required
            />
          </div>

          {/* Loading state */}
          {loading ? (
            <button type="button" className="btn btn-neutral mt-4" disabled>
              Updating...
            </button>
          ) : (
            <button type="submit" className="btn btn-neutral mt-4">
              Update Information
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
