
import { FaRegCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
    FiShield,
    FiArrowRight,
    FiArrowLeft,
} from "react-icons/fi";
import { useFormik } from "formik";

function OTPVerification() {
    const formik = useFormik({
        initialValues: {
            otp: ["", "", "", "", "", ""],
        },

        onSubmit: (values) => {
            console.log("OTP Code:", values.otp.join(""));
        },
    });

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
                    We sent a 6-digit confirmation code to your email. Enter it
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
                            adam@example.com
                        </span>
                    </div>

                    <Link
                        to="/forgot-password"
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
                            6-Digit Security Code
                        </label>

                        <div className="flex justify-center gap-2">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    name={`otp.${index}`}
                                    value={formik.values.otp[index]}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="h-11 w-10 rounded-md border border-border bg-input text-center text-lg font-semibold text-text outline-none transition focus:border-primary"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Resend Code */}
                    <p className="mb-5 text-center text-[12px] text-secondary">
                        Didn't get a code?{" "}
                        <button
                            type="button"
                            className="font-semibold cursor-pointer hover:underline"
                        >
                            Resend Code
                        </button>
                    </p>

                    {/* Verify Button */}
                    <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-text py-2.5 text-xs font-semibold text-background transition hover:opacity-90"
                    >
                        <FaRegCheckCircle size={16} />
                        Verify & Continue
                        <FiArrowRight size={16} />
                    </button>

                </form>

                {/* Back Link */}
                <div className="mt-5 text-center">
                    <Link
                        to="/forgot-password"
                        className="inline-flex items-center gap-2 text-[10px] text-secondary transition hover:text-primary"
                    >
                        <FiArrowLeft size={12} />
                        Back to Request Code
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default OTPVerification;
