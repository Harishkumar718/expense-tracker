import { useState } from "react";

function Register({ onShowLogin }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async () => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/auth/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            setMessage(data.message);
            setError("");

            setName("");
            setEmail("");
            setPassword("");
        } else {
            setError(data.message);
            setMessage("");
        }
    };

    return (
        <div className="register-container">

            <div className="register-form">

                <h2>Create Account</h2>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="register-button"
                    onClick={handleRegister}
                >
                    Register
                </button>

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="success-message">
                        {message}
                    </p>
                )}
                <p>
                    Already have an account?
                    <button
                        type="button"
                        className="switch-button"
                        onClick={onShowLogin}
                    >
                        Login
                    </button>
                </p>

            </div>

        </div>
    );
}

export default Register;