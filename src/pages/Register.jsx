import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { getAuth, updateProfile } from 'firebase/auth';

const Register = () => {
    const [nameError,setNameError]=useState("");
    const [passwordError, setPasswordError] = useState("");
    const {createUser,setUser,updateUser}=use(AuthContext);
    const navigate = useNavigate();
    const auth = getAuth();

    const handleRegister =(e)=>{
       e.preventDefault();
       const form =e.target;
       const name = form.name.value;
       const photo = form.photo.value;
       const email = form.email.value;
       const password = form.password.value;

       if(name.length<4){
        setNameError("Name should be more than 3 characters ");
        return;
       }else{
        setNameError("");
       }

      //  const password = form.password.value;

       const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/; // At least one lowercase, one uppercase, and at least 6 characters
    if (!passwordRegex.test(password)) {
      setPasswordError("Password must be at least 6 characters, include both uppercase and lowercase letters.");
      return;
    } else {
      setPasswordError("");
    }

     createUser(email, password)
    .then((result) => {
      const createdUser = result.user;

      // Update display name and photo
      updateProfile(createdUser, {
        displayName: name,
        photoURL: photo,
      })
        .then(() => {
          createdUser.reload().then(() => {
            const reloadedUser = getAuth().currentUser;
            setUser(reloadedUser);
            navigate("/");
          });
        })
        .catch((error) => {
          console.error("Profile update error:", error);
        });
    })
    .catch((error) => {
      alert(error.message);
      console.error("Registration error:", error);
    });
};
    
    return (
       <div className='flex justify-center min-h-screen items-center'>
                   <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5 ">
               <h2 className='font-semibold text-2xl text-center'>Register your account</h2>
               <form onSubmit={handleRegister} className="card-body ">
                 <fieldset className="fieldset">
                   <label className="label">Name</label>
                   <input name="name" type="text" className="input" placeholder="Name"
                   required />

                   {nameError && <p className="text-xs text-error">{nameError}</p>}

                   <label className="label">Photo URL</label>
                   <input name='photo' type="text" className="input" placeholder="Photo URL" required />

                   <label className="label">Email</label>
                   <input name='email' type="email" className="input" placeholder="Email" required/>

                   <label className="label">Password</label>
                   <input name='password' type="password" className="input" placeholder="Password" required/>
                   {passwordError && <p className="text-xs text-error">{passwordError}</p>}

                   
                   <button type='submit' className="btn btn-neutral mt-4 ">Register</button>
                   <p className='pt-5 font-semibold text-center'>Already have an account ? <Link to="/auth/Login"> Login</Link></p>
                 </fieldset>
               </form>
               </div>
               </div>
    );
};

export default Register;