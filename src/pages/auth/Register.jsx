
import { Link } from "react-router-dom";
import Input from "../../components/common/Input";
import { MdPersonAddAlt } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { useFormik } from "formik";

function Register() {
    const formik = useFormik({
        initialValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            termsAccepted: false,
        },

        onSubmit: (values) => {
            console.log("Register Data:", values);
        },
    });

    return (
        <section className="w-full max-w-sm">

            {/* Page Heading */}
            <div className="mb-6 flex flex-col justify-center items-center text-center">
                <p className="mb-3 rounded-full border border-border px-3 py-1 text-[12px] text-[#8EC5FF] flex justify-center items-center gap-1">
                    <BsStars size={16} />
                    Free Trial Account
                </p>

                <h1 className="mb-2 text-2xl font-bold text-text">
                    Create your account
                </h1>

                <p className="text-[14px] text-secondary">
                    Join LinkVault to store, tag, and organize all your essential
                    bookmarks in one secure vault.
                </p>
            </div>

            {/* Register Card */}
            <div className="rounded-xl border border-border bg-surface p-6">

                <form
                    onSubmit={formik.handleSubmit}
                    className="flex flex-col gap-3"
                >
                    <Input
                        label="Full Name"
                        name="fullName"
                        placeholder="Sarah Connor"
                        icon={FiUser}
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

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

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="At least 8 characters"
                        icon={FiLock}
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        name="confirmPassword"
                        placeholder="Repeat your password"
                        icon={FiLock}
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    {/* Terms Checkbox */}
                    <label className="flex items-center gap-1 text-[10px] leading-relaxed text-secondary">
                        <input
                            type="checkbox"
                            name="termsAccepted"
                            checked={formik.values.termsAccepted}
                            onChange={formik.handleChange}
                            className="mt-0.5 accent-primary"
                        />
                        <span className="text-[12px]">
                            I agree to LinkVault's{" "}
                            <span className="text-[#E2E8F0] underline cursor-pointer">Terms of Service</span>
                            {" "}and{" "}
                            <span className="text-[#E2E8F0] underline cursor-pointer">Privacy Policy</span>
                        </span>
                    </label>

                    <button
                        type="submit"
                        className="w-full rounded-md bg-text py-2.5 text-[14px] font-semibold text-background transition hover:opacity-90 cursor-pointer flex justify-center items-center gap-1"
                    >
                        <MdPersonAddAlt className="text-[18px]" />
                        Create Account
                    </button>

                </form>

                {/* Social Login */}
                <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-border"></div>

                    <span className="text-[12px] text-muted">
                        OR SIGN UP WITH
                    </span>

                    <div className="h-px flex-1 bg-border"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        className="rounded-md border border-border bg-input py-2 text-xs text-text hover:border-primary cursor-pointer flex justify-center items-center gap-2"
                    >
                        <FcGoogle className="text-[20px]" />
                        Google
                    </button>

                    <button
                        type="button"
                        className="rounded-md border border-border bg-input py-2 text-xs text-text hover:border-primary cursor-pointer flex justify-center items-center gap-2"
                    >
                        <FaGithub className="text-[20px]" />
                        GitHub
                    </button>
                </div>

                <p className="mt-5 text-center text-[12px] text-secondary flex justify-center items-center gap-1">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-text hover:underline flex items-center gap-1"
                    >
                        Sign in
                        <FaArrowRightLong />
                    </Link>
                </p>

            </div>
        </section>
    );
}

export default Register;

