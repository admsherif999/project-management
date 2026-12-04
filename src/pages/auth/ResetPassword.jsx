
import { Link } from "react-router-dom";
import {
    FiLock,
    FiCheckCircle,
    FiArrowLeft,
    FiMail
} from "react-icons/fi";
import { useFormik } from "formik";

import Input from "../../components/common/Input";
import { IoKeyOutline } from "react-icons/io5";

function ResetPassword() {

    const formik = useFormik({
        initialValues: {
            newPassword: "",
            confirmPassword: "",
        },
        onSubmit: (values) => {
            console.log("Reset Password Data:", values);
        }
    })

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
                    Enter your 6-digit OTP code and choose a new secure
                    password for your vault.
                </p>
            </div>

            {/* Reset Password Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                {/* Verified Email */}
                <div className="mb-5 flex items-center justify-between rounded-md border border-border bg-input px-3 py-3">
                    <p className="text-[14px] text-text flex items-center gap-2">
                        <FiMail size={16} className="text-[#51A2FF]" />
                        adam@example.com
                    </p>

                    <span className="flex items-center gap-1 text-[12px] text-success">
                        <FiCheckCircle size={12} />
                        Verified Email
                    </span>
                </div>

                <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>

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

                    <Input
                        label="Confirm New Password"
                        type="password"
                        name="confirmPassword"
                        placeholder="Repeat your new password"
                        icon={FiLock}
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    <button
                        type="submit"
                        className="w-full rounded-md bg-text py-2.5 text-[14px] cursor-pointer font-semibold text-background transition hover:opacity-90"
                    >
                        <span className="inline-flex items-center justify-center gap-2">
                            <IoKeyOutline size={16} />
                            Reset Password
                        </span>
                    </button>

                </form>

                <div className="mt-5 text-center">
                    <p className="mt-5 text-center text-[12px] text-secondary flex justify-center items-center gap-1">
                        Remember your credentials?{" "}
                        <Link to={"/login"} className="font-semibold text-text hover:underline flex items-center gap-1">Sign In</Link >
                    </p>
                </div>

            </div>
        </section>
    );
}

export default ResetPassword;

