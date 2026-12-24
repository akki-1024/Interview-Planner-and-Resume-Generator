import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ErrorBanner from "../../../components/ErrorBanner";
import "../form.auth.scss";

const Register = () => {

    const { loading, error, setError, clearError, handleRegister } = useAuth();
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
    });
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

        if (!formData.email.trim() || !formData.username.trim() || !formData.password.trim()) {
            setError("Please provide username, email and password.");
            return;
        }

        setIsSubmitting(true);
        try {
            const ok = await handleRegister({
                email: formData.email.trim(),
                username: formData.username.trim(),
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
                <h1>Register</h1>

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
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            value={formData.username}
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
                        {isSubmitting ? "Creating account..." : "Register"}
                    </button>

                </form>

                <p>Already have an account? <Link to={"/login"}>Login</Link></p>
            </div>
        </main>
    );
};

export default Register