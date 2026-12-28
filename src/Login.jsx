
import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});


    async function handleLogin(e) {
        e.preventDefault();

        let newErrors = {};

        // Email validation
        if (email.trim() === "") {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email address";
        }

        // Password validation
        if (password.trim() === "") {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // Connect with backend API
        try {
            const response = await fetch("https://backend-neon-sigma-22.vercel.app/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password: password
                })
            });

            const data = await response.json();
            if (response.ok) {
                onLogin(email.trim());
            } else {
                alert(data.message);
            }

        } catch (error) {
            alert("Unable to connect to server. Please try again.");
        }
    }


    return (
        <div className="login-container">

            <div className="login-card">

                <h1 className="logo">
                    Login<span>Hub.</span>
                </h1>

                <h2>Welcome Back!</h2>

                <p className="subtitle">
                    Please enter your details to sign in.
                </p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <input
                        type="text"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors({ ...errors, email: "" });
                        }}
                    />

                    {errors.email && (
                        <p className="error">{errors.email}</p>
                    )}

                    <label>Password</label>

                    <div className="password-container">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrors({ ...errors, password: "" });
                            }}
                        />

                        <button
                            type="button"
                            className="show-password"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    {errors.password && (
                        <p className="error">{errors.password}</p>
                    )}

                    <div className="forgot">
                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit">Login</button>

                </form>

                <p className="signup">
                    Don't have an account? <a href="#">Sign Up</a>
                </p>

            </div>

        </div>
    );
}

export default Login;
