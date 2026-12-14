import * as Yup from "yup";

// Password validation rule
const passwordRule =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// Email validation
const emailRule = Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required");

// Password validation
const passwordRuleSchema = Yup.string()
    .required("Password is required")
    .matches(
        passwordRule,
        "Password must contain at least 8 characters, uppercase, lowercase, number, and special character"
    );

// Register Schema
export const registerSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .required("Full name is required"),

    email: emailRule,

    password: passwordRuleSchema,

    confirmPassword: Yup.string()
        .required("Please confirm your password")
        .oneOf([Yup.ref("password")], "Passwords must match"),

    termsAccepted: Yup.boolean()
        .oneOf([true], "You must accept the terms and conditions"),
});

// Login Schema
export const loginSchema = Yup.object({
    email: emailRule,

    password: Yup.string()
        .required("Password is required"),
});

// Email Schema (Forgot Password)
export const emailSchema = Yup.object({
    email: emailRule,
});

// OTP Verification Schema
export const otpVerificationSchema = Yup.object({
    email: emailRule,

    otp: Yup.string()
        .required("OTP is required")
        .matches(/^\d{4}$/, "OTP must be exactly 4 digits"),
});

// Reset Password Schema
export const resetPasswordSchema = Yup.object({
    email: emailRule,

    otp: Yup.string()
        .required("OTP is required")
        .matches(/^\d{4}$/, "OTP must be exactly 4 digits"),

    newPassword: passwordRuleSchema,

    confirmNewPassword: Yup.string()
        .required("Please confirm your new password")
        .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});
