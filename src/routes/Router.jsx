import { createBrowserRouter } from "react-router";
import HomeLayout from "../HomeLayout/HomeLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import CompanyList from "../pages/CompanyList";
import CompanyDetails from "../pages/CompanyDetails";
import NotFound from "../pages/NotFound";
import AuthLayout from "../HomeLayout/AuthLayout";
import PrivateRoute from "../provider/PrivateRoute";
import About from "../pages/About";
import ForgotPassword from "../pages/ForgotPassword";
import UpdateProfile from "../pages/UpdateProfile";
import Loading from "../pages/Loading";


const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      loader: () => fetch('/Companies.json'),

      children: [
        {
          path: "/",
          element: <Home />,
          loader: () => fetch('/Companies.json'),
        },
        
        {
          path: "/auth",
          element: <AuthLayout></AuthLayout>,
          children:[
            {
              path: "/auth/Login",
              element: <Login></Login>,
            },
            {
              path: "/auth/Register",
              element: <Register></Register>,
            },
            
           
          ]

        },
       
         
          {
            path: "/Profile",
            element: <PrivateRoute>
              <Profile></Profile>
            </PrivateRoute>
          },
          {
            path: "/companies",
            element: <CompanyList></CompanyList>,
            loader: () => fetch('/Companies.json'),
            hydrateFallbackElement: <Loading></Loading>,
            
          },
          {
            path: "/company/:id",
            element: <PrivateRoute>
              <CompanyDetails></CompanyDetails>
            </PrivateRoute>,
            loader: () => fetch('/Companies.json'),
            hydrateFallbackElement: <Loading></Loading>,
          },
      ]
    },
    {
      path: "*",
      element: <NotFound></NotFound>
    },
    {
              path: "/about",
              element: <About></About>
     },
     {
      path: '/auth/forgot-password',
      element: <ForgotPassword />
     },
     {
      path: "/update-profile",
      element: <PrivateRoute><UpdateProfile /></PrivateRoute>, 
}

            
  ]);
  

export default router;