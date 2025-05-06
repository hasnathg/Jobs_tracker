import { createBrowserRouter } from "react-router";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <h3>Home Layout</h3>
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