import {useState} from "react";

function Login({ isLoggedIn, onLoginSuccess,  onLogout, onShowRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem("token", data.token);
            onLoginSuccess();
        } else {
            setError(data.message);
        }
    };

    return (
        <div className="login-container">

            {isLoggedIn ? (
                <div className="logged-in">
                    <p>Welcome back!</p>

                    <button
                        className="logout-button"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
            ) : (
                <div className="login-form">

                    <h2>Login</h2>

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
                        className="login-button"
                        onClick={handleLogin}
                    >
                        Login
                    </button>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}
                    <p>
                        Don't have an account?
                        <button
                            type="button"
                            className="switch-button"
                            onClick={onShowRegister}
                        >
                            Register
                        </button>
                    </p>

                </div>
            )}

        </div>
    );
}

export default Login;