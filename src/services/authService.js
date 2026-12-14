import axios from "axios";

// Create Axios instance
const authApi = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Signup
export const signup = (userData) => {
    return authApi.post("/auth/signup", userData);
};

// Verify OTP
export const verifyOTP = (otpData) => {
    return authApi.post("/auth/verify-otp", otpData);
};

// Resend OTP
export const resendOTP = (email) => {
    return authApi.post("/auth/resend-otp", { email });
};

// Login
export const login = (loginData) => {
    return authApi.post("/auth/login", loginData);
};

// Forgot Password
export const forgotPassword = (email) => {
    return authApi.post("/auth/forgot-password", { email });
};

// Reset Password
export const resetPassword = (resetData) => {
    return authApi.post("/auth/reset-password", resetData);
};

// Get User Profile
export const getProfile = (token) => {
    return authApi.get("/auth/profile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
