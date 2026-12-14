
import { FaRegCheckCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import {
    FiShield,
    FiArrowRight,
    FiArrowLeft,
} from "react-icons/fi";
import { useFormik } from "formik";
import { useContext, useState } from "react";

import { AuthContext } from "../../context/AuthContext";
import { verifyOTP, resendOTP } from "../../services/authService";

function OTPVerification() {

    const { email } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [resendMessage, setResendMessage] = useState("");
    const [remainingAttempts, setRemainingAttempts] = useState(null);

    const formik = useFormik({
        initialValues: {
            otp: "",
        },

        validate: (values) => {
            const errors = {};

            if (!/^\d{4}$/.test(values.otp)) {
                errors.otp = "OTP must be exactly 4 digits";
            }

            return errors;
        },

        onSubmit: async (values) => {
            try {
                setLoading(true);
                setApiError("");

                await verifyOTP({
                    email,
                    otp: values.otp,
                });

                navigate("/login");

            } catch (error) {
                setApiError(
                    error.response?.data?.message ||
                    "Invalid OTP. Please try again."
                );
            } finally {
                setLoading(false);
            }
        },
    });

    const handleOtpChange = (value, index) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        const otpArray = formik.values.otp.split("");

        otpArray[index] = digit;

        formik.setFieldValue(
            "otp",
            otpArray.join("").slice(0, 4)
        );
    };

    const handleResendOTP = async () => {
        try {
            setResendLoading(true);
            setResendMessage("");
            setApiError("");

            const response = await resendOTP(email);

            setRemainingAttempts(response.data.remainingAttempts);

            setResendMessage("A new OTP has been sent to your email.");

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Failed to resend OTP. Please try again.";

            setApiError(message);

            if (error.response?.status === 429) {
                setRemainingAttempts(0);
            }

        } finally {
            setResendLoading(false);
        }
    };

    return (
        <section className="w-full max-w-sm">

            {/* Page Heading */}
            <div className="mb-6 text-center">
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[12px] text-[#8EC5FF]">
                    <FiShield size={13} />
                    Identity Verification
                </span>

                <h1 className="mb-2 text-2xl font-bold text-text">
                    Enter verification code
                </h1>

                <p className="text-[14px] text-secondary">
                    We sent a 4-digit confirmation code to your email. Enter it
                    below to verify your identity.
                </p>
            </div>

            {/* OTP Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                {/* Email Information */}
                <div className="mb-5 flex items-center justify-between rounded-md border border-border bg-input px-3 py-3">
                    <div className="flex items-center gap-2">
                        <FiShield size={14} className="text-primary" />

                        <span className="text-[14px] text-text">
                            {email || "No email provided"}
                        </span>
                    </div>

                    <Link
                        to="/register"
                        className="text-[12px] text-primary hover:underline"
                    >
                        Change
                    </Link>
                </div>

                <form
                    onSubmit={formik.handleSubmit}
                    className="flex flex-col"
                >

                    {/* OTP Inputs */}
                    <div className="mb-5">
                        <label className="mb-3 block text-center text-[12px] font-semibold uppercase tracking-wider text-secondary">
                            4-Digit Security Code
                        </label>

                        <div className="flex justify-center gap-2">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={formik.values.otp[index] || ""}
                                    onChange={(e) =>
                                        handleOtpChange(e.target.value, index)
                                    }
                                    onBlur={() =>
                                        formik.setFieldTouched("otp", true)
                                    }
                                    className="h-11 w-10 rounded-md border border-border bg-input text-center text-lg font-semibold text-text outline-none transition focus:border-primary"
                                />
                            ))}
                        </div>

                        {formik.touched.otp && formik.errors.otp && (
                            <p className="mt-2 text-center text-xs text-red-500">
                                {formik.errors.otp}
                            </p>
                        )}
                    </div>

                    {/* Resend Code */}
                    <div className="mb-5 text-center">
                        <p className="text-[12px] text-secondary">
                            Didn't get a code?{" "}
                            <button
                                type="button"
                                onClick={handleResendOTP}
                                disabled={resendLoading || remainingAttempts === 0 || !email}
                                className="font-semibold cursor-pointer hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {resendLoading ? "Sending..." : "Resend Code"}
                            </button>
                        </p>

                        {remainingAttempts !== null && (
                            <p className="mt-2 text-xs text-secondary">
                                Remaining attempts: {remainingAttempts}
                            </p>
                        )}

                        {resendMessage && (
                            <p className="mt-2 text-xs text-green-500">
                                {resendMessage}
                            </p>
                        )}
                    </div>

                    {/* API Error */}
                    {apiError && (
                        <p className="mb-4 text-center text-xs text-red-500">
                            {apiError}
                        </p>
                    )}

                    {/* Verify Button */}
                    <button
                        type="submit"
                        disabled={loading || !email}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-text py-2.5 text-xs font-semibold text-background transition hover:opacity-90 disabled:opacity-60"
                    >
                        <FaRegCheckCircle size={16} />
                        {loading ? "Verifying..." : "Verify & Continue"}
                        {!loading && <FiArrowRight size={16} />}
                    </button>

                </form>

                {/* Back Link */}
                <div className="mt-5 text-center">
                    <Link
                        to="/register"
                        className="inline-flex items-center gap-2 text-[10px] text-secondary transition hover:text-primary"
                    >
                        <FiArrowLeft size={12} />
                        Back to Registration
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default OTPVerification;
