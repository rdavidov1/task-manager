// Import useState hook for managing component state
import { useState } from "react";

// Import login API function from services layer
import { login } from "../services/api";

// Login component receives onLogin and goToRegister callbacks as props
export default function Login({ onLogin, goToRegister }) {

    // State to store email input value
    const [email, setEmail] = useState("");

    // State to store password input value
    const [password, setPassword] = useState("");

    // Handle form submission
    const handleSubmit = async (e) => {
        // Prevent default browser form submission
        e.preventDefault();

        // Call backend login API with email and password
        const data = await login(email, password);

        // If JWT token is returned
        if (data.token) {
            // Save token in local storage
            localStorage.setItem("token", data.token);

            // Notify parent component that login was successful
            onLogin();
        } else {
            alert(data.message || "Login failed");
        }
    };

    return (
        // Container to center the login form
        <div className="min-h-screen flex items-center justify-center">

            {/* Login form */}
            <form className="bg-white p-6 rounded shadow w-96" onSubmit={handleSubmit}>

                {/* Form title */}
                <h2 className="text-xl mb-4 text-center">Login</h2>

                {/* Email input field */}
                <input
                    className="border p-2 mb-2 w-full"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                {/* Password input field */}
                <input
                    type="password"
                    className="border p-2 mb-4 w-full"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                {/* Submit button */}
                <button className="bg-blue-500 text-white px-4 py-2 w-full mb-2">
                    Login
                </button>

                {/* 👇 מעבר למסך הרשמה (שלב 3) */}
                <button
                    type="button"
                    onClick={goToRegister}
                    className="text-sm text-blue-500 underline w-full"
                >
                    Don't have an account? Register
                </button>

            </form>
        </div>
    );
}
