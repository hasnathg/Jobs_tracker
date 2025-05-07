import { createBrowserRouter } from "react-router";
import HomeLayout from "../HomeLayout/HomeLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import CompanyList from "../pages/CompanyList";
import CompanyDetails from "../pages/CompanyDetails";
import NotFound from "../pages/NotFound";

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
          path: "/login",
          element: <Login></Login>
        },
        {
          path: "/auth",
          element: <h3>Authentication Layout</h3>
        },
        // {
        //     path: "/login",
        //     element: <Login></Login>
        //   },
          {
            path: "/Register",
            element: <Register></Register>
          },
          {
            path: "/Profile",
            element: <Profile></Profile>
          },
          {
            path: "/companies",
            element: <CompanyList></CompanyList>,
            loader: () => fetch('/Companies.json'),
          },
          {
            path: "/company/:id",
            element: <CompanyDetails></CompanyDetails>,
            loader: () => fetch('/Companies.json'),
          },
      ]
    },
    {
      path: "*",
      element: <NotFound></NotFound>
    }
  ]);
  

export default router;