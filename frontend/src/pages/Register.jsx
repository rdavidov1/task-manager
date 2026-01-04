import { useState } from "react";
import { register } from "../services/api";

export default function Register({ onRegister, goToLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const data = await register(email, password);

        if (data.token) {
            localStorage.setItem("token", data.token);
            onRegister();
        } else {
            setError(data.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow w-96"
            >
                <h2 className="text-xl mb-4 text-center">Register</h2>

                {error && (
                    <p className="text-red-500 text-sm mb-2 text-center">
                        {error}
                    </p>
                )}

                <input
                    className="border p-2 mb-2 w-full"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    className="border p-2 mb-4 w-full"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 w-full mb-2"
                >
                    Register
                </button>

                <button
                    type="button"
                    onClick={goToLogin}
                    className="text-sm text-blue-500 underline w-full"
                >
                    Already have an account? Login
                </button>
            </form>
        </div>
    );
}
