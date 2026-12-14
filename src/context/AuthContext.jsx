import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [email, setEmail] = useState(localStorage.getItem("email") || "");

    const handleSetEmail = (value) => {
        setEmail(value);
        localStorage.setItem("email", value);
    };

    const clearEmail = () => {
        setEmail("");
        localStorage.removeItem("email");
    };

    return (
        <AuthContext.Provider
            value={{ email, setEmail: handleSetEmail, clearEmail }}
        >
            {children}
        </AuthContext.Provider>
    );
}