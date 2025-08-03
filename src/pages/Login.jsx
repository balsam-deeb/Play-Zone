import React, { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isRegister, setIsRegister] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage(isRegister ? "Registered! Please log in." : "Logged in!");
    };

    return (
        <div className="login">
        <h1>{isRegister ? "Register for MySpotify" : "Login to MySpotify"}</h1>
        <form onSubmit={handleSubmit}>
            <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            />
            <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />
        <button type="submit">{isRegister ? "Register" : "Login"}</button>
        </form>
        {message && <div className="login-message">{message}</div>}
        <p>
            {isRegister ? "Already have an account?" : "Don't have an account?"}
            <button className="toggle-btn" onClick={() => setIsRegister(!isRegister)}>
                {isRegister ? "Login" : "Register"}
            </button>
        </p>
        </div>
    );
}

export default Login; 