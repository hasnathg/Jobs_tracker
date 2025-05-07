import { createBrowserRouter } from "react-router";
import HomeLayout from "../HomeLayout/HomeLayout";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <HomeLayout></HomeLayout>
        },
        {
            path: "/auth",
            element: <h3>Authentication Layout</h3>
        },
        {
            path: "/career",
            element: <h3>career Layout</h3>
        },
        {
            path: "/*",
            element: <h3>Error 404</h3>
        },

    ]
);

export default router;