import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import { toast } from 'react-toastify';

const Navbar = () => {
  const {user, logOut}=use(AuthContext);
  const handleLogOut=()=>{
     logOut().then(() => {
      // alert("You Logged Out")
      toast.success("Logged out successfully")
    }).catch((error) => {
      // An error happened.
    });
  }
    return (
        <div className="navbar bg-base-100 shadow-sm mx-auto px-4">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      
    </div>
    <div className='flex'>
        <img className='h-10 w-auto' src="/logo.JPG" alt="logo" />
    <NavLink className="btn btn-ghost text-xl">JobsTracker</NavLink>
    </div>
   
  </div>
  <div className="navbar-center hidden lg:flex">
    
  </div>
  <div className="navbar-end flex gap-5">
    <div className=''>{user && user.email} </div>
    
  <NavLink to="/" className="btn">Home</NavLink>
  <NavLink to="/about" className="btn">About</NavLink>

  
  {
    user? (<button onClick={handleLogOut} className='btn'>Log Out</button>) :(<NavLink to="/auth/login" className="btn">Login</NavLink>)
  }
   
   {
  user ? (
    <NavLink to="/profile" className="btn btn-circle">
      <img
        src={user.photoURL || "/default-avatar.png"}
        alt="Profile"
        className="w-10 h-10 rounded-full"
      />
    </NavLink>
  ) : (
    <NavLink to="/auth/register" className="btn">Register</NavLink>
  )
}


  </div>
</div>


    );
};

export default Navbar;