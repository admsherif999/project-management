
import { Link } from "react-router-dom";
import { FiMail, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { IoKeyOutline } from "react-icons/io5";
import { LuSend } from "react-icons/lu";
import Input from "../../components/common/Input";
import { useFormik } from "formik";

function ForgetPassword() {

    const formik = useFormik({
        initialValues: {
            email: "",
        },

        onSubmit: (values) => {
            console.log("Forget Password Data:", values);
        }
    })

    return (
        <section className="w-full max-w-sm">

            {/* Page Heading */}
            <div className="mb-6 flex flex-col justify-center items-center text-center">
                <p className="mb-3 rounded-full border border-border px-3 py-1 text-[14px] text-[#8EC5FF] flex justify-center items-center gap-1">
                    <IoKeyOutline size={16} />
                    Password Recovery
                </p>

                <h1 className="mb-2 text-2xl font-bold text-text">
                    Reset your password
                </h1>

                <p className="text-[14px] text-secondary">
                    Forgot your password? Enter your email address and we will
                    send you a 6-digit verification code to reset it.
                </p>
            </div>

            {/* Forget Password Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>

                    <Input
                        label="Registered Email"
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        icon={FiMail}
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-md bg-text py-2.5 text-[14px] font-semibold text-background transition hover:opacity-90 cursor-pointer"
                    >
                        <LuSend size={16} />
                        Send Verification Code
                        <FiArrowRight size={14} />
                    </button>

                </form>

                <div className="mt-5 text-center">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-[12px] text-secondary transition hover:text-primary"
                    >
                        <FiArrowLeft size={12} />
                        Back to Sign in
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default ForgetPassword;
