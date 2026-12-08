import { createBrowserRouter } from "react-router";
import Register from "../Modules/auth/pages/Register";
import Profile from "../Modules/auth/pages/Profile";
const router = createBrowserRouter([
    {
        path:"/register",
        element:<Register/>
    },{
        path:"/profile",
        element:<Profile/>
    }
])
export default router