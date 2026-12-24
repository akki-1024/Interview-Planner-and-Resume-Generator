import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import ErrorBanner from "../../../components/ErrorBanner";
import "../form.auth.scss";

const Login = () => {

    const { loading, error, setError, clearError, handleLogin } = useAuth();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        clearError();
    }, [clearError]);

    const handleChange = (e) => {
        if (error) clearError();
        setFormData((pre) => ({ ...pre, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email.trim() || !formData.password.trim()) {
            setError("Please enter both email and password.");
            return;
        }

        setIsSubmitting(true);
        try {
            const ok = await handleLogin({
                email: formData.email.trim(),
                password: formData.password,
            });
            if (ok) {
                navigate("/");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading && !isSubmitting) {
        return (
            <main className="auth-page">
                <h1>Loading...</h1>
            </main>
        );
    }

    return (
        <main className="auth-page">
            <div className="form-container">
                <h1>Login</h1>

                <form onSubmit={handleSubmit} noValidate>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <ErrorBanner message={error} onDismiss={clearError} />

                    <button
                        type="submit"
                        className="button primary-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p>Create a account? <Link to={"/register"}>Register</Link></p>
            </div>
        </main>
    );
};

export default Login