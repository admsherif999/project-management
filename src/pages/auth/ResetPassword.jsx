
import { Link, useNavigate } from "react-router-dom";
import {
    FiLock,
    FiCheckCircle,
    FiArrowLeft,
    FiMail
} from "react-icons/fi";
import { useFormik } from "formik";
import { useState, useContext } from "react";

import Input from "../../components/common/Input";
import { IoKeyOutline } from "react-icons/io5";
import { resetPasswordSchema } from "../../utils/validationSchemas";
import { AuthContext } from "../../context/AuthContext";
import { resetPassword } from "../../services/authService";

import { resendOTP } from "../../services/authService";

function ResetPassword() {

    const { email, clearEmail } = useContext(AuthContext);
    const navigate = useNavigate();
    const [resendLoading, setResendLoading] = useState(false);
    const [resendMessage, setResendMessage] = useState("");
    const [resendError, setResendError] = useState("");
    const [remainingAttempts, setRemainingAttempts] = useState(null);

    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const handleResendOTP = async () => {
        try {
            setResendLoading(true);
            setResendMessage("");
            setResendError("");

            const response = await resendOTP(email);

            setRemainingAttempts(response.data.remainingAttempts);

            setResendMessage("A new OTP has been sent to your email.");

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Failed to resend OTP. Please try again.";

            setResendError(message);

            if (error.response?.status === 429) {
                setRemainingAttempts(0);
            }

        } finally {
            setResendLoading(false);
        }
    };

    const formik = useFormik({
        initialValues: {
            email: email,
            otp: "",
            newPassword: "",
            confirmNewPassword: "",
        },

        validationSchema: resetPasswordSchema,

        onSubmit: async (values) => {
            try {
                setLoading(true);
                setApiError("");

                await resetPassword(values);

                clearEmail();

                navigate("/login");

            } catch (error) {
                setApiError(
                    error.response?.data?.message ||
                    "Something went wrong. Please try again."
                );
            } finally {
                setLoading(false);
            }
        }
    });

    return (
        <section className="w-full max-w-sm">

            {/* Page Heading */}
            <div className="mb-6 text-center flex flex-col justify-center items-center">
                <p className="mb-3 rounded-full border border-border px-3 py-1 text-[14px] text-[#8EC5FF] flex justify-center items-center gap-1">
                    <IoKeyOutline size={16} />
                    Security Verification
                </p>

                <h1 className="mb-2 text-2xl font-bold text-text">
                    Reset Your Password
                </h1>

                <p className="text-[14px] text-secondary">
                    Enter your 4-digit OTP code and choose a new secure
                    password for your vault.
                </p>
            </div>

            {/* Reset Password Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                {/* Verified Email */}
                <div className="mb-5 flex items-center justify-between rounded-md border border-border bg-input px-3 py-3">
                    <p className="text-[14px] text-text flex items-center gap-2">
                        <FiMail size={16} className="text-[#51A2FF]" />
                        {email}
                    </p>

                    <span className="flex items-center gap-1 text-[12px] text-success">
                        <FiCheckCircle size={12} />
                        Verified Email
                    </span>
                </div>

                <form
                    className="flex flex-col gap-4"
                    onSubmit={formik.handleSubmit}
                >

                    {/* OTP */}
                    <div>
                        <Input
                            label="4-Digit OTP Code"
                            name="otp"
                            placeholder="Enter your verification code"
                            icon={IoKeyOutline}
                            value={formik.values.otp}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.touched.otp && formik.errors.otp && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.otp}
                            </p>
                        )}
                    </div>


                    <div className="flex flex-col gap-2">
                        <button
                            type="button"
                            onClick={handleResendOTP}
                            disabled={resendLoading || remainingAttempts === 0}
                            className="self-start text-xs font-semibold text-primary hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resendLoading ? "Sending..." : "Resend OTP"}
                        </button>

                        {remainingAttempts !== null && (
                            <p className="text-xs text-secondary">
                                Remaining attempts: {remainingAttempts}
                            </p>
                        )}

                        {resendMessage && (
                            <p className="text-xs text-green-500">
                                {resendMessage}
                            </p>
                        )}

                        {resendError && (
                            <p className="text-xs text-red-500">
                                {resendError}
                            </p>
                        )}
                    </div>

                    {/* New Password */}
                    <div>
                        <Input
                            label="New Password"
                            type="password"
                            name="newPassword"
                            placeholder="At least 8 characters"
                            icon={FiLock}
                            value={formik.values.newPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.touched.newPassword && formik.errors.newPassword && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.newPassword}
                            </p>
                        )}
                    </div>

                    {/* Confirm New Password */}
                    <div>
                        <Input
                            label="Confirm New Password"
                            type="password"
                            name="confirmNewPassword"
                            placeholder="Repeat your new password"
                            icon={FiLock}
                            value={formik.values.confirmNewPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.touched.confirmNewPassword && formik.errors.confirmNewPassword && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.confirmNewPassword}
                            </p>
                        )}
                    </div>

                    {apiError && (
                        <p className="text-xs text-red-500">
                            {apiError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-text py-2.5 text-[14px] cursor-pointer font-semibold text-background transition hover:opacity-90 disabled:opacity-60"
                    >
                        <span className="inline-flex items-center justify-center gap-2">
                            <IoKeyOutline size={16} />
                            {loading ? "Resetting..." : "Reset Password"}
                        </span>
                    </button>

                </form>

                <div className="mt-5 text-center">
                    <p className="mt-5 text-center text-[12px] text-secondary flex justify-center items-center gap-1">
                        Remember your credentials?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-text hover:underline flex items-center gap-1"
                        >
                            Sign In
                        </Link>
                    </p>
                </div>

            </div>
        </section>
    );
}

export default ResetPassword;
