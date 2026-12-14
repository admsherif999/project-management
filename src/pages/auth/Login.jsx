
import { Link } from "react-router-dom";
import Input from "../../components/common/Input";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { LuLogIn } from "react-icons/lu";
import { FiMail, FiLock } from "react-icons/fi";
import { useFormik } from "formik";
import { useState } from "react";

import { loginSchema } from "../../utils/validationSchemas";
import { login } from "../../services/authService";

import { useNavigate } from "react-router-dom";

function Login() {
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },

        validationSchema: loginSchema,

        onSubmit: async (values) => {
            try {
                setLoading(true);
                setApiError("");
                setSuccessMessage("");

                const response = await login(values);

                const token = response.data.accessToken;

                if (!token) {
                    throw new Error("Access token was not returned.");
                }

                // Save access token
                localStorage.setItem("accessToken", token);
                navigate("/home");

                console.log("Login successful:", response.data);

            } catch (error) {
                setApiError(
                    error.response?.data?.message ||
                    error.message ||
                    "Login failed. Please try again."
                );
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <section className="w-full max-w-sm">

            {/* Page Heading */}
            <div className="mb-6 text-center">
                <span className="mb-3 inline-block rounded-full border border-[#1C398E80] px-3 py-1 text-[12px] text-[#8EC5FF]">
                    Secure Sign In
                </span>

                <h1 className="mb-2 text-2xl font-bold text-text">
                    Welcome back
                </h1>

                <p className="text-[14px] text-secondary">
                    Sign in to your LinkVault account to access your saved links
                    and collections.
                </p>
            </div>

            {/* Login Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                <form
                    onSubmit={formik.handleSubmit}
                    className="flex flex-col gap-4"
                >
                    {/* Email */}
                    <div>
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            icon={FiMail}
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.touched.email && formik.errors.email && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between">
                            <label className="text-[12px] font-semibold uppercase tracking-wider text-[#CAD5E2]">
                                Password
                            </label>

                            <Link
                                to="/forgot-password"
                                className="text-[12px] text-primary hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            icon={FiLock}
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.touched.password && formik.errors.password && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>

                    {/* Remember Me */}
                    <label className="flex items-center gap-2 text-[12px] text-secondary">
                        <input type="checkbox" className="accent-primary" />
                        Remember me on this device
                    </label>

                    {/* API Messages */}
                    {apiError && (
                        <p className="text-xs text-red-500">
                            {apiError}
                        </p>
                    )}

                    {successMessage && (
                        <p className="text-xs text-green-500">
                            {successMessage}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-text py-2.5 text-[14px] font-semibold text-background transition hover:opacity-90 cursor-pointer flex justify-center items-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <LuLogIn className="text-[16px]" />
                        {loading ? "Signing in..." : "Sign in"}
                    </button>

                </form>

                {/* Social Login */}
                <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-border"></div>
                    <span className="text-[12px] text-muted">
                        OR CONTINUE WITH
                    </span>
                    <div className="h-px flex-1 bg-border"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        className="rounded-md border border-border bg-input py-2 text-[14px] text-text hover:border-primary cursor-pointer flex justify-center items-center gap-1"
                    >
                        <FcGoogle className="text-[20px]" />
                        Google
                    </button>

                    <button
                        type="button"
                        className="rounded-md border border-border bg-input py-2 text-[14px] text-text hover:border-primary cursor-pointer flex justify-center items-center gap-2"
                    >
                        <FaGithub className="text-[20px]" />
                        GitHub
                    </button>
                </div>

                <p className="mt-5 text-center text-[12px] text-secondary flex justify-center items-center gap-1">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-text hover:underline flex items-center gap-1"
                    >
                        Create one now
                        <FaArrowRightLong />
                    </Link>
                </p>

            </div>
        </section>
    );
}

export default Login;
