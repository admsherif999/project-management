
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getProfile } from "../services/authService";

function Home() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                const response = await getProfile(token);

                setProfile(response.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem("accessToken");
                    navigate("/login", { replace: true });
                    return;
                }

                setError(
                    error.response?.data?.message ||
                    "Failed to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        navigate("/login", { replace: true });
    };

    return (
        <main className="min-h-screen bg-background p-6 text-text">
            <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-6">
                <h1 className="mb-2 text-2xl font-bold">
                    Welcome to LinkVault!
                </h1>

                <p className="mb-6 text-sm text-secondary">
                    You are successfully logged in.
                </p>

                {loading && (
                    <p className="text-sm text-secondary">
                        Loading your profile...
                    </p>
                )}

                {error && (
                    <p className="mb-4 text-sm text-red-500">
                        {error}
                    </p>
                )}

                {profile && (
                    <div className="mb-6">
                        <h2 className="mb-3 font-semibold">
                            Your Profile Data
                        </h2>

                        <pre className="overflow-x-auto rounded-md bg-input p-4 text-xs">
                            {JSON.stringify(profile, null, 2)}
                        </pre>
                    </div>
                )}

                <button
                    onClick={handleLogout}
                    className="rounded-md bg-text px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
                >
                    Logout
                </button>
            </div>
        </main>
    );
}

export default Home;
