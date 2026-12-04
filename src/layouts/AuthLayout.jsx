import { Outlet } from "react-router-dom";

function AuthLayout() {
    return (
        <main className="min-h-screen w-full bg-background flex items-center justify-center px-4 py-8">
            <Outlet />
        </main>
    );
}

export default AuthLayout;
