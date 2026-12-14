
import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgetPassword from "../pages/auth/ForgetPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import OTPVerification from "../pages/auth/OTPVerification";

import ProtectedRoute from "../components/common/ProtectedRoute";
import Home from "../pages/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <AuthLayout />,
        children: [
            { path: "login", element: <Login /> },
            { path: "register", element: <Register /> },
            { path: "forgot-password", element: <ForgetPassword /> },
            { path: "reset-password", element: <ResetPassword /> },
            { path: "verify-otp", element: <OTPVerification /> },
        ],
    },
    {
        element: <ProtectedRoute />,
        children: [
            { path: "/home", element: <Home /> },
        ],
    },
]);

export default router;
